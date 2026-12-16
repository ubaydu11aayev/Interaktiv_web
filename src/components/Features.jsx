import { ADVANTAGES, STATS } from '../content';
import { t } from '../i18n';
import { useCountUp, useInViewOnce } from '../hooks';
import { formatNumber } from '../utils';
import { Reveal, SectionHead } from './common';
import { IconSlot } from './Icon';

const WHY_IMAGE = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80';

function Stat({ value, suffix, label, to }) {
  const [ref, inView] = useInViewOnce({ threshold: 0.5 });
  const current = useCountUp(value, inView);
  return (
    <li className="stat" ref={ref}>
      <span className="stat__value">{formatNumber(current)}{suffix}</span>
      <a className="stat__label card-link" href={`#/${to}`}>{label}</a>
    </li>
  );
}

/** Markaz raqamlari: bosh sahifa va "Maktab profili" uchun umumiy */
export function Stats() {
  return (
    <ul className="stats" aria-label={t("Markaz ko'rsatkichlari")}>
      {STATS.map((s) => <Stat key={s.label} {...s} />)}
    </ul>
  );
}

/** "Nega bizni tanlash kerak" — afzalliklar ro'yxati, rasm va statistika */
export default function Features() {
  return (
    <section className="section section--panel" id="why" aria-labelledby="whyTitle">
      <div className="container">
        <SectionHead
          id="whyTitle"
          title={t('Nega bizni tanlash kerak')}
          subtitle={t("Biz shunchaki dars bermaymiz — har bir o'quvchini aniq natijaga olib chiqamiz.")}
        />

        <div className="why">
          <ul className="why__list">
            {ADVANTAGES.map((a, i) => (
              <Reveal as="li" key={a.title} className="why-item" delay={i * 0.06}>
                <IconSlot name={a.icon} className="why-item__icon" />
                <div>
                  <h3 className="why-item__title"><a className="card-link" href={`#/${a.to}`}>{a.title}</a></h3>
                  <p className="why-item__text">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="why__media">
            <img src={WHY_IMAGE} alt={t('Kutubxonada noutbuk atrofida birga ishlayotgan yoshlar')} loading="lazy" width="1000" height="667" />
          </Reveal>
        </div>

        <Stats />
      </div>
    </section>
  );
}
