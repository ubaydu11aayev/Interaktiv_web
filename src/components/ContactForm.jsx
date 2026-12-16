import { useRef, useState } from 'react';
import { SITE } from '../content';
import { t } from '../i18n';
import { buildContactMessage, sendToTelegram } from '../telegram';
import { cx, formatPhone, phoneDigits, storage } from '../utils';
import { Reveal, SectionHead } from './common';
import { Icon } from './Icon';
import MapCard from './MapCard';

const EMPTY = { name: '', email: '', phone: '', message: '', website: '' };
const MAX = 500;

function validate(v) {
  return {
    name: v.name.trim().length < 3 ? t('Ism va familiyangizni kiriting') : '',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()) ? '' : t("Email manzilni to'g'ri kiriting"),
    phone: phoneDigits(v.phone).length < 9 ? t("Telefon raqamni to'liq kiriting") : '',
    message: v.message.trim() ? '' : t('Xabaringizni yozing')
  };
}

/** Xabar formasi. title berilsa (Contact us sahifasi) — karta sarlavhasi va maydonlar ikonkasi ham chiqadi */
export function MessageForm({ title, text }) {
  const [values, setValues] = useState(EMPTY);
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', text: '' }); // idle | loading | ok | error
  const formRef = useRef(null);
  const errors = validate(values);
  const set = (name) => (e) => setValues((v) => ({ ...v, [name]: e.target.value }));

  // Qavs yoki chiziqcha o'chirilsa — oxirgi raqam ham o'chadi
  const onPhone = (e) => {
    let d = phoneDigits(e.target.value);
    if (e.nativeEvent.inputType?.startsWith('delete') && d && d === phoneDigits(values.phone)) d = d.slice(0, -1);
    setValues((v) => ({ ...v, phone: formatPhone(d) }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setTried(true);
    const bad = Object.keys(errors).find((k) => errors[k]);
    if (bad) { formRef.current.elements[bad].focus(); return; }
    const done = () => { setValues(EMPTY); setTried(false); setStatus({ type: 'ok', text: t("Xabaringiz yuborildi. Tez orada siz bilan bog'lanamiz!") }); };
    if (values.website) { done(); return; } // spam-bot
    if (Date.now() - Number(storage.get('ba-last-submit') || 0) < 30000) {
      setStatus({ type: 'error', text: t('Xabaringiz allaqachon yuborilgan. Iltimos, biroz kuting.') });
      return;
    }
    setStatus({ type: 'loading', text: '' });
    try {
      await sendToTelegram(buildContactMessage(values));
      storage.set('ba-last-submit', String(Date.now()));
      done();
    } catch (err) {
      console.error('Xabar yuborishda xato:', err);
      setStatus({ type: 'error', text: t("Xabar yuborilmadi. Qayta urinib ko'ring yoki {phone} raqamiga qo'ng'iroq qiling.", { phone: SITE.phone }) });
    }
  };

  const field = (name, icon, label, props) => {
    const Tag = props.rows ? 'textarea' : 'input';
    const error = tried && errors[name];
    return (
      <div className={cx('field', error && 'is-invalid')}>
        <label className="field__label" htmlFor={`c-${name}`}>{title && <Icon name={icon} />}{label}</label>
        <Tag className="field__input" id={`c-${name}`} name={name} value={values[name]} onChange={set(name)}
             aria-invalid={Boolean(error)} aria-describedby={error ? `c-${name}-error` : undefined} {...props} />
        {error && <p className="field__error" id={`c-${name}-error`}>{error}</p>}
      </div>
    );
  };
  const loading = status.type === 'loading';

  return (
    <Reveal className="contact-card">
      {title && (
        <div className="contact-card__head">
          <h2 className="contact__title">{title}</h2>
          <p>{text}</p>
        </div>
      )}
      <form noValidate onSubmit={onSubmit} ref={formRef}>
        {field('name', 'user', t('Ism familiya'), { type: 'text', autoComplete: 'name', maxLength: 60, placeholder: t('Ism va familiyangiz') })}
        {field('email', 'mail', t('Email manzil'), { type: 'email', autoComplete: 'email', maxLength: 100, placeholder: 'email@example.com' })}
        {field('phone', 'phone', t('Telefon raqam'), { type: 'tel', autoComplete: 'tel', placeholder: '+998 (90) 123-45-67', onChange: onPhone })}
        {field('message', 'chat', t('Xabar'), { rows: 4, maxLength: MAX, placeholder: t('Xabar matni...') })}
        <p className="contact-card__count">{values.message.length}/{MAX}</p>
        <div className="hp-field" aria-hidden="true">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
        </div>
        {status.text && <p className={status.type === 'ok' ? 'form__ok' : 'form__alert'} role="status">{status.text}</p>}
        <button type="submit" className="btn btn--primary btn--block" disabled={loading}>
          <Icon name="telegram" /> {loading ? t('Yuborilmoqda...') : t('Xabar yuborish')}
        </button>
      </form>
    </Reveal>
  );
}

/** Bosh sahifa: xabar formasi va xarita yonma-yon */
export default function ContactForm() {
  return (
    <section className="section section--panel" id="message" aria-labelledby="messageTitle">
      <div className="container">
        <SectionHead id="messageTitle" title={t("Biz bilan bog'lanish")} subtitle={t("Savolingiz bo'lsa, yozib qoldiring — javob beramiz")} />
        <div className="form-map">
          <MessageForm />
          <MapCard />
        </div>
      </div>
    </section>
  );
}
