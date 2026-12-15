import { ABOUT, COURSES, COURSE_CATEGORIES } from '../content';
import { t } from '../i18n';
import { Reveal, SectionHead } from './common';
import { Icon, IconSlot } from './Icon';

/** "Markaz haqida" sahifasi: tanishuv, qadriyatlar va ta'lim yo'nalishlari */
export default function About({ onOpenCourse }) {
  return (
    <>
      <section className="section section--panel" aria-labelledby="aboutTitle">
        <div className="container about">
          <Reveal className="about__copy">
            <h2 className="section-title" id="aboutTitle">{ABOUT.title}</h2>
            {ABOUT.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <a href="#/register" className="btn btn--accent btn--lg">{t("Ro'yxatdan o'tish")} <Icon name="arrowRight" /></a>
          </Reveal>
          <Reveal className="why__media">
            <img src={ABOUT.image} alt={ABOUT.alt} loading="lazy" width="1000" height="667" />
          </Reveal>
        </div>
      </section>

      <section className="section section--panel" aria-labelledby="valuesTitle">
        <div className="container">
          <SectionHead id="valuesTitle" title={t('Missiya va qadriyatlar')} subtitle={t('Har bir darsimiz ortida turgan tamoyillar')} />
          <div className="values">
            {ABOUT.values.map((v, i) => (
              <Reveal as="article" className="value-card" key={v.title} delay={i * 0.1}>
                <IconSlot name={v.icon} className="why-item__icon" />
                <h3><a className="card-link" href={`#/${v.to}`}>{v.title}</a></h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--panel" aria-labelledby="dirTitle">
        <div className="container">
          <SectionHead id="dirTitle" title={t("Ta'lim yo'nalishlari")} subtitle={t("O'zingizga mos yo'nalishni tanlang")} />
          <div className="directions">
            {COURSE_CATEGORIES.filter((c) => c.id !== 'all').map((cat, i) => (
              <Reveal as="article" className="direction-card" key={cat.id} delay={i * 0.08}>
                <h3>{cat.label}</h3>
                <ul>
                  {COURSES.filter((c) => c.category === cat.id).map((c) => (
                    <li key={c.id}>
                      <button type="button" className="link-btn" aria-haspopup="dialog" onClick={() => onOpenCourse(c.id)}><Icon name="check" /> {c.title}</button>
                    </li>
                  ))}
                </ul>
                <a href={`#/courses/${cat.id}`} className="btn btn--primary btn--sm btn--block">{t("Batafsil ko'rish")}</a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
