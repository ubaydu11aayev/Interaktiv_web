import { SITE } from '../content';
import { t } from '../i18n';

/** Maxfiylik siyosati va foydalanish shartlari (matnlar: data.js → LEGAL) */
export default function LegalPage({ sections }) {
  return (
    <section className="section section--panel">
      <div className="container">
        <div className="article legal">
          {sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              {s.text.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}
          <section>
            <h2>{t('Savollar uchun')}</h2>
            <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a> · <a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a></p>
          </section>
        </div>
      </div>
    </section>
  );
}
