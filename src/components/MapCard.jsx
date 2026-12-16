import { SITE } from '../content';
import { t } from '../i18n';
import { Reveal } from './common';
import { Icon } from './Icon';

/** Google xarita */
export function MapFrame() {
  return (
    <div className="contact__map">
      <iframe
        title={t('{name} joylashuvi — Google xarita', { name: SITE.name })}
        src={SITE.mapEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}

/** Manzil, xarita va ish vaqti kartasi (bosh sahifa) */
export default function MapCard() {
  return (
    <Reveal className="map-card">
      <div className="map-card__head">
        <h3>{t('Bizning manzil')}</h3>
        <p><a href={SITE.mapLink} target="_blank" rel="noopener noreferrer">{SITE.address}</a></p>
      </div>
      <MapFrame />
      <p className="map-card__hours">
        <Icon name="clock" />
        <span>{SITE.workHours}<br />{SITE.workHoursNote}</span>
      </p>
    </Reveal>
  );
}
