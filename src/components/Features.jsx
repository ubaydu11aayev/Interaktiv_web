import { ADVANTAGES, STATS } from '../data';
import { useCountUp, useInViewOnce } from '../hooks';
import { formatNumber } from '../utils';
import { Reveal, SectionHead } from './common';
import { IconSlot } from './Icon';

const WHY_IMAGE = 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1000&q=80';

function Stat({ value, suffix, label }) {
  const [ref, inView] = useInViewOnce({ threshold: 0.5 });
  const current = useCountUp(value, inView);
  return (
    <li className="stat" ref={ref}>
      <span className="stat__value">{formatNumber(current)}{suffix}</span>
      <span className="stat__label">{label}</span>
    </li>
  );
}

/** "Nega bizni tanlash kerak" — afzalliklar ro'yxati, rasm va statistika */
export default function Features() {
  return (
    <section className="section section--panel" id="why" data-nav="home" aria-labelledby="whyTitle">
      <div className="container">
        <SectionHead
          id="whyTitle"
          title="Nega bizni tanlash kerak"
          subtitle="Biz shunchaki dars bermaymiz — har bir o'quvchini aniq natijaga olib chiqamiz."
        />

        <div className="why">
          <ul className="why__list">
            {ADVANTAGES.map((a, i) => (
              <Reveal as="li" key={a.title} className="why-item" delay={i * 0.06}>
                <IconSlot name={a.icon} className="why-item__icon" />
                <div>
                  <h3 className="why-item__title">{a.title}</h3>
                  <p className="why-item__text">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="why__media">
            <img src={WHY_IMAGE} alt="O'quvchilar sinfda ustoz bilan dars qilmoqda" loading="lazy" width="1000" height="667" />
          </Reveal>
        </div>

        <ul className="stats" aria-label="Markaz ko'rsatkichlari">
          {STATS.map((s) => <Stat key={s.label} {...s} />)}
        </ul>
      </div>
    </section>
  );
}
