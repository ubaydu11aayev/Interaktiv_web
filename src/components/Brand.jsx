import { SITE } from '../content';
import { t } from '../i18n';
import { cx } from '../utils';

/* Belgi: ko'k doira, oq hoshiya va oq "tasdiq" belgisi (✓) */
const CHECK = 'M37 47C40 44.5 43 46 45 49L47.5 52.5C54 41 62 33 72 27C73 26.5 73.6 27.4 73 28C64 35 56 45 49.5 57C48.3 59 46 59.2 44.8 57.2C42.5 53.5 40 50.5 37 47Z';

/**
 * Logotip belgisi (SVG).
 * withText — doira ichida "INTERACTIVE EDUCATION" yozuvi bilan (katta o'lchamlar uchun)
 */
export function LogoMark({ withText = false, className }) {
  return (
    <svg className={cx('logo__mark', className)} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="47" fill="#0E3A7E" stroke="#fff" strokeWidth="3.5" />
      {withText ? (
        <>
          <path d={CHECK} fill="#fff" />
          <g fill="#fff" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" textAnchor="middle">
            <text x="50" y="71" fontSize="10.2">INTERACTIVE</text>
            <text x="50" y="83" fontSize="10.2">EDUCATION</text>
          </g>
        </>
      ) : (
        <path d={CHECK} fill="#fff" transform="translate(50 50) scale(1.4) translate(-55.3 -42.9)" />
      )}
    </svg>
  );
}

/** Logotip havola sifatida: belgi + nom */
export function Logo({ stacked = false, className }) {
  return (
    <a href="#/home" className={cx('logo', stacked && 'logo--stacked', className)} aria-label={`${SITE.name} — ${t('Bosh sahifa')}`}>
      <LogoMark withText={stacked} />
      <span className="logo__text">Interactive<br />Education</span>
    </a>
  );
}
