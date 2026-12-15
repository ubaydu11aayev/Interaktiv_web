import { useEffect, useRef, useState } from 'react';
import { lang, LANGS, setLanguage, t } from '../i18n';
import { cx } from '../utils';
import { Icon } from './Icon';

/* Windows bayroq emojilarini ko'rsatmaydi — shuning uchun SVG */
const FLAGS = {
  uz: (
    <>
      <path fill="#1EB53A" d="M0 0h24v16H0z" /><path fill="#fff" d="M0 0h24v10.4H0z" /><path fill="#0099B5" d="M0 0h24v5H0z" />
      <path fill="#CE1126" d="M0 5h24v.5H0zM0 10.4h24v.5H0z" />
      <circle cx="4.4" cy="2.5" r="1.7" fill="#fff" /><circle cx="5.1" cy="2.5" r="1.7" fill="#0099B5" />
    </>
  ),
  ru: <><path fill="#fff" d="M0 0h24v16H0z" /><path fill="#0039A6" d="M0 5.33h24V16H0z" /><path fill="#D52B1E" d="M0 10.66h24V16H0z" /></>,
  en: (
    <>
      <path fill="#012169" d="M0 0h24v16H0z" />
      <path stroke="#fff" strokeWidth="3.2" d="M0 0l24 16M24 0L0 16" /><path stroke="#C8102E" strokeWidth="1.3" d="M0 0l24 16M24 0L0 16" />
      <path stroke="#fff" strokeWidth="5.3" d="M12 0v16M0 8h24" /><path stroke="#C8102E" strokeWidth="3.2" d="M12 0v16M0 8h24" />
    </>
  )
};

function Flag({ id }) {
  return <svg className="flag" viewBox="0 0 24 16" aria-hidden="true" focusable="false">{FLAGS[id]}</svg>;
}

/** Header'dagi til tanlash ro'yxati */
export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const btnRef = useRef(null);
  const current = LANGS.find((l) => l.id === lang);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); } };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={cx('lang', open && 'is-open')} ref={ref}>
      <button type="button" className="lang__btn" ref={btnRef} aria-expanded={open} aria-label={`${t('Tilni tanlash')}: ${current.label}`} onClick={() => setOpen((o) => !o)}>
        <Flag id={lang} />
        <span className="lang__full">{current.label}</span>
        <span className="lang__short">{current.short}</span>
        <Icon name="chevronDown" />
      </button>
      {open && (
        <ul className="lang__list">
          {LANGS.map((l) => (
            <li key={l.id}>
              <button type="button" lang={l.id} aria-current={l.id === lang ? 'true' : undefined} onClick={() => { setOpen(false); setLanguage(l.id); }}>
                <Flag id={l.id} /> {l.label} {l.id === lang && <Icon name="check" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
