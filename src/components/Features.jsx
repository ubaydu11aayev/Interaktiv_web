import { ADVANTAGES } from '../data';
import { Reveal, SectionHead } from './common';
import { IconSlot } from './Icon';

/** "Nega biz?" — afzalliklar */
export default function Features() {
  return (
    <section className="section" id="why" data-nav="home" aria-labelledby="whyTitle">
      <div className="container">
        <SectionHead
          id="whyTitle"
          eyebrow="Afzalliklarimiz"
          title={<>Nega aynan <span className="text-brand">biz?</span></>}
          subtitle="Biz shunchaki dars bermaymiz — har bir o'quvchini aniq natijaga olib chiqamiz."
        />
        <div className="features-grid">
          {ADVANTAGES.map((a, i) => (
            <Reveal as="article" key={a.title} className="feature-card" delay={(i % 3) * 0.1}>
              <IconSlot name={a.icon} className="feature-card__icon" />
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
