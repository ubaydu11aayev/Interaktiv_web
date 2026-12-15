import { SITE } from '../data';
import { Reveal } from './common';
import { Icon } from './Icon';

/** Manzil, Google xarita va ish vaqti kartasi */
export default function MapCard() {
  return (
    <Reveal className="map-card">
      <div className="map-card__head">
        <h3>Bizning manzil</h3>
        <p>{SITE.address}</p>
      </div>
      <div className="contact__map">
        <iframe
          title={`${SITE.name} joylashuvi — Google xarita`}
          src={SITE.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <p className="map-card__hours">
        <Icon name="clock" />
        <span>{SITE.workHours}<br />{SITE.workHoursNote}</span>
      </p>
    </Reveal>
  );
}
