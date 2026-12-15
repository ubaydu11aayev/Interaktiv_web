import { useEffect, useMemo, useRef, useState } from 'react';
import { COURSES, COURSE_CATEGORIES, SITE } from '../data';
import { buildTelegramMessage, sendToTelegram } from '../telegram';
import { cx, formatPhone, getCourse, phoneDigits, prefersReducedMotion, storage } from '../utils';
import { Reveal, SectionHead } from './common';
import { Icon, IconSlot } from './Icon';
import MapCard from './MapCard';

const INITIAL = { name: '', phone: '', age: '', course: '', time: '', comment: '', website: '' };

const TIME_OPTIONS = [
  { value: 'Ertalab', hint: '08:00–12:00' },
  { value: 'Tushdan keyin', hint: '12:00–17:00' },
  { value: 'Kechqurun', hint: '17:00–20:00' }
];

/** Har bir maydon tekshiruvi — xato matni yoki bo'sh satr */
const VALIDATORS = {
  name(v) {
    const value = v.trim();
    if (!value) return 'Iltimos, ism va familiyangizni kiriting';
    if (value.length < 3) return "Ism kamida 3 ta harfdan iborat bo'lishi kerak";
    if (!/^[\p{L}\s'ʻʼ‘’`-]+$/u.test(value)) return "Ismda faqat harflar bo'lishi mumkin";
    return '';
  },
  phone(v) {
    const d = phoneDigits(v);
    if (!d.length) return 'Telefon raqamingizni kiriting';
    if (d.length < 9) return "Raqam to'liq emas. Namuna: +998 (90) 123-45-67";
    return '';
  },
  age(v) {
    if (v === '') return 'Yoshingizni kiriting';
    const n = Number(v);
    if (!Number.isInteger(n)) return "Yosh butun son bo'lishi kerak";
    if (n < 5 || n > 80) return "Yosh 5 dan 80 gacha bo'lishi kerak";
    return '';
  },
  course: (v) => (v ? '' : 'Iltimos, kursni tanlang'),
  time: (v) => (v ? '' : 'Sizga qulay vaqtni tanlang'),
  comment: (v) => (v.length > 500 ? "Izoh 500 belgidan oshmasligi kerak" : '')
};
const FIELD_NAMES = Object.keys(VALIDATORS);

/** Kurslarni kategoriyalar bo'yicha guruhlash (select uchun) */
const COURSE_GROUPS = COURSE_CATEGORIES
  .filter((c) => c.id !== 'all')
  .map((cat) => ({ ...cat, courses: COURSES.filter((c) => c.category === cat.id) }))
  .filter((g) => g.courses.length);

/** withMap — bosh sahifa uchun: oq panelda forma va xarita yonma-yon */
export default function RegisterForm({ prefill, withMap = false }) {
  const [values, setValues] = useState(INITIAL);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success
  const [alert, setAlert] = useState('');
  const fields = useRef({});
  const successRef = useRef(null);

  const errors = useMemo(
    () => Object.fromEntries(FIELD_NAMES.map((n) => [n, VALIDATORS[n](values[n])])),
    [values]
  );

  const set = (name, value) => setValues((v) => ({ ...v, [name]: value }));
  const touch = (name) => setTouched((t) => (t[name] ? t : { ...t, [name]: true }));

  // Kurs modali yoki tarif kartasidan kelgan ma'lumotlarni formaga qo'yish
  useEffect(() => {
    if (!prefill) return;
    setStatus('idle');
    setValues((v) => ({
      ...v,
      ...(prefill.courseId && { course: prefill.courseId }),
      ...(prefill.comment && { comment: prefill.comment })
    }));
    if (prefill.courseId) touch('course');
    const t = setTimeout(() => fields.current.name?.focus({ preventScroll: true }), prefersReducedMotion ? 0 : 700);
    return () => clearTimeout(t);
  }, [prefill]);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  /* ---------- Telefon maskasi: +998 (90) 123-45-67 ---------- */
  const onPhoneChange = (e) => {
    let digits = phoneDigits(e.target.value);
    // Qavs yoki chiziqcha o'chirilsa — oxirgi raqamni o'chiramiz
    const inputType = e.nativeEvent.inputType || '';
    if (inputType.startsWith('delete') && digits === phoneDigits(values.phone) && digits.length) {
      digits = digits.slice(0, -1);
    }
    set('phone', formatPhone(digits));
  };
  const onPhoneFocus = () => { if (!values.phone) set('phone', '+998 '); };
  const onPhoneBlur = () => {
    if (phoneDigits(values.phone).length) touch('phone');
    else { set('phone', ''); if (touched.phone) touch('phone'); }
  };

  /* ---------- Real-time validatsiya: blur'dan keyin har bir kiritishda ---------- */
  const onBlur = (name) => () => { if (values[name] !== '') touch(name); };
  const showError = (name) => (touched[name] ? errors[name] : '');
  const fieldClass = (name) => cx(
    'field',
    touched[name] && errors[name] && 'is-invalid',
    touched[name] && !errors[name] && values[name] !== '' && name !== 'comment' && 'is-valid'
  );
  const inputProps = (name) => ({
    id: `f-${name}`,
    name,
    value: values[name],
    'aria-invalid': touched[name] ? Boolean(errors[name]) : undefined,
    'aria-describedby': `f-${name}-error`,
    ref: (el) => { fields.current[name] = el; }
  });

  const resetForm = () => { setValues(INITIAL); setTouched({}); setAlert(''); };

  const onSubmit = async (e) => {
    e.preventDefault();
    setAlert('');
    setTouched(Object.fromEntries(FIELD_NAMES.map((n) => [n, true])));

    const firstInvalid = FIELD_NAMES.find((n) => errors[n]);
    if (firstInvalid) {
      const el = firstInvalid === 'time' ? document.querySelector('input[name="time"]') : fields.current[firstInvalid];
      el?.focus();
      setAlert("Iltimos, belgilangan maydonlarni to'g'ri to'ldiring.");
      return;
    }

    // Spam tuzog'i to'ldirilgan — bot. Jim turib "muvaffaqiyat" ko'rsatamiz.
    if (values.website) { resetForm(); setStatus('success'); return; }

    // Juda tez-tez yuborishdan himoya (30 soniya)
    if (Date.now() - Number(storage.get('ba-last-submit') || 0) < 30000) {
      setAlert('Arizangiz allaqachon yuborilgan. Iltimos, biroz kuting.');
      return;
    }

    setStatus('loading');
    try {
      await sendToTelegram(buildTelegramMessage({
        name: values.name.trim(),
        phone: formatPhone(phoneDigits(values.phone)),
        age: values.age,
        course: getCourse(values.course)?.title || values.course,
        time: values.time,
        comment: values.comment.trim()
      }));
      storage.set('ba-last-submit', String(Date.now()));
      resetForm();
      setStatus('success');
    } catch (err) {
      console.error('Ariza yuborishda xato:', err);
      setAlert(`Xabar yuborilmadi. Internet aloqasini tekshirib, qayta urinib ko'ring yoki ${SITE.phone} raqamiga qo'ng'iroq qiling.`);
      setStatus('idle');
    }
  };

  const loading = status === 'loading';

  const formCard = (
    <Reveal className="register__card">
      {status === 'success' ? (
        <div className="form-success" tabIndex={-1} ref={successRef}>
          <svg className="form-success__icon" viewBox="0 0 52 52" aria-hidden="true">
            <circle className="form-success__circle" cx="26" cy="26" r="24" fill="none" />
            <path className="form-success__check" fill="none" d="M15 27l7 7 15-15" />
          </svg>
          <h3>Arizangiz qabul qilindi!</h3>
          <p>Tez orada siz bilan bog'lanamiz!</p>
          <button type="button" className="btn btn--outline" onClick={() => setStatus('idle')}>Yana ariza yuborish</button>
        </div>
      ) : (
        <form className="form" noValidate onSubmit={onSubmit} aria-describedby="formNote">
          <h3 className="form__title">Ariza qoldirish</h3>

          {/* Spam botlar uchun tuzoq (foydalanuvchiga ko'rinmaydi) */}
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="f-website">Website</label>
            <input type="text" id="f-website" name="website" tabIndex={-1} autoComplete="off"
                   value={values.website} onChange={(e) => set('website', e.target.value)} />
          </div>

          <div className={fieldClass('name')}>
            <label className="field__label" htmlFor="f-name">Ism familiya <span aria-hidden="true">*</span></label>
            <input className="field__input" type="text" autoComplete="name" placeholder="Masalan: Aziz Karimov" maxLength={60}
                   {...inputProps('name')} onChange={(e) => set('name', e.target.value)} onBlur={onBlur('name')} />
            <p className="field__error" id="f-name-error">{showError('name')}</p>
          </div>

          <div className="form__row">
            <div className={fieldClass('phone')}>
              <label className="field__label" htmlFor="f-phone">Telefon <span aria-hidden="true">*</span></label>
              <input className="field__input" type="tel" autoComplete="tel" inputMode="tel" placeholder="+998 (90) 123-45-67"
                     {...inputProps('phone')} onChange={onPhoneChange} onFocus={onPhoneFocus} onBlur={onPhoneBlur} />
              <p className="field__error" id="f-phone-error">{showError('phone')}</p>
            </div>
            <div className={fieldClass('age')}>
              <label className="field__label" htmlFor="f-age">Yosh <span aria-hidden="true">*</span></label>
              <input className="field__input" type="number" inputMode="numeric" min={5} max={80} placeholder="18"
                     {...inputProps('age')} onChange={(e) => set('age', e.target.value)} onBlur={onBlur('age')} />
              <p className="field__error" id="f-age-error">{showError('age')}</p>
            </div>
          </div>

          <div className={fieldClass('course')}>
            <label className="field__label" htmlFor="f-course">Kurs <span aria-hidden="true">*</span></label>
            <div className="select-wrap">
              <select className="field__input" {...inputProps('course')} onChange={(e) => { set('course', e.target.value); touch('course'); }}>
                <option value="">Kursni tanlang</option>
                {COURSE_GROUPS.map((g) => (
                  <optgroup key={g.id} label={g.label}>
                    {g.courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </optgroup>
                ))}
              </select>
            </div>
            <p className="field__error" id="f-course-error">{showError('course')}</p>
          </div>

          <fieldset className={fieldClass('time')}>
            <legend className="field__label">Qulay vaqt <span aria-hidden="true">*</span></legend>
            <div className="time-options" aria-describedby="f-time-error">
              {TIME_OPTIONS.map((o) => (
                <label className="time-option" key={o.value}>
                  <input type="radio" name="time" value={o.value} checked={values.time === o.value}
                         aria-invalid={touched.time ? Boolean(errors.time) : undefined}
                         onChange={() => { set('time', o.value); touch('time'); }} />
                  <span><strong>{o.value}</strong><small>{o.hint}</small></span>
                </label>
              ))}
            </div>
            <p className="field__error" id="f-time-error">{showError('time')}</p>
          </fieldset>

          <div className={fieldClass('comment')}>
            <label className="field__label" htmlFor="f-comment">Izoh <span className="field__optional">(ixtiyoriy)</span></label>
            <textarea className="field__input" rows={3} maxLength={500} placeholder="Savolingiz yoki istaklaringiz..."
                      {...inputProps('comment')} onChange={(e) => set('comment', e.target.value)} onBlur={onBlur('comment')} />
            <div className="field__meta">
              <p className="field__error" id="f-comment-error">{showError('comment')}</p>
              <span className="field__count">{values.comment.length} / 500</span>
            </div>
          </div>

          {alert && <p className="form__alert" role="alert">{alert}</p>}

          <button type="submit" className={cx('btn btn--accent btn--lg btn--block form__submit', loading && 'is-loading')} disabled={loading} aria-busy={loading}>
            <span className="btn__label">{loading ? 'Yuborilmoqda...' : 'Arizani yuborish'}</span>
            {loading ? <span className="btn__spinner" aria-hidden="true" /> : <Icon name="arrowRight" />}
          </button>
          <p className="form__note" id="formNote">Tugmani bosish orqali shaxsiy ma'lumotlaringizni qayta ishlashga rozilik bildirasiz.</p>
        </form>
      )}
    </Reveal>
  );

  if (withMap) {
    return (
      <section className="section section--panel" id="register" aria-labelledby="registerTitle">
        <div className="container">
          <SectionHead id="registerTitle" title="Biz bilan bog'lanish" subtitle="Savollaringiz bormi? Ariza qoldiring — o'zimiz qo'ng'iroq qilamiz!" />
          <div className="form-map">
            {formCard}
            <MapCard />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section register" id="register" aria-labelledby="registerTitle">
      <div className="container register__inner">
        <Reveal className="register__info">
          <span className="eyebrow eyebrow--light">Ro'yxatdan o'tish</span>
          <h2 className="section-title section-title--light" id="registerTitle">
            Bepul sinov darsiga <span className="text-accent">hoziroq</span> yoziling
          </h2>
          <p className="register__lead">
            Formani to'ldiring — administratorimiz 15 daqiqa ichida siz bilan bog'lanib,
            darajangizni aniqlaydi va qulay guruhni tanlashga yordam beradi.
          </p>
          <ul className="register__benefits">
            {['Birinchi dars mutlaqo bepul', 'Bepul daraja aniqlash testi', "Shaxsiy o'quv rejasi", "Hech qanday majburiyat yo'q"].map((b) => (
              <li key={b}><IconSlot name="check" className="check-badge" /> {b}</li>
            ))}
          </ul>
          <div className="register__contact">
            <IconSlot name="phone" />
            <div>
              <small>Savollaringiz bormi? Qo'ng'iroq qiling:</small>
              <a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>
            </div>
          </div>
        </Reveal>

        {formCard}
      </div>
    </section>
  );
}
