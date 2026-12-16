/* Matnlari data-pages.js da turgan sahifalar.
   Har bir bo'lim turi ("type") uchun — bitta kichik komponent, ro'yxati fayl oxirida. */
import { useId } from 'react';
import { COURSE_CATEGORIES, COURSES, PODCASTS, SITE, STAGES } from '../content';
import { t } from '../i18n';
import { cx, formatDate, getCourse, getTeacher } from '../utils';
import Accordion from './Accordion';
import { LogoMark } from './Brand';
import { Reveal, SectionHead } from './common';
import { CourseCard } from './Courses';
import { Stats } from './Features';
import { Icon, IconSlot } from './Icon';
import { CtaBand } from './PageHeader';
import { ResultCards, Testimonials } from './Results';

/** Bo'lim qobig'i: sarlavha va tarkib */
function Section({ title, subtitle, children }) {
  const id = useId();
  return (
    <section className="section section--panel" aria-labelledby={title ? id : undefined}>
      <div className="container">
        {title && <SectionHead id={id} title={title} subtitle={subtitle} />}
        {children}
      </div>
    </section>
  );
}

/** 3 ga bo'linadigan kartalar uch ustunda, qolganlari to'rt ustunda */
const Grid = ({ count, children }) => <div className={cx('cards', count % 3 ? 'cards--4' : 'cards--3')}>{children}</div>;
const More = () => <span className="card-more" aria-hidden="true">{t('Batafsil')} <Icon name="arrowRight" /></span>;

/** Matn + rasm. stage berilsa, rasm ta'lim bosqichidan olinadi */
function Split({ title, text, list, facts, stage, image, alt }) {
  const id = useId();
  const photo = stage ? STAGES.find((s) => s.to === stage) : { image, alt };
  return (
    <section className="section section--panel" aria-labelledby={id}>
      <div className="container split">
        <Reveal className="split__copy">
          <h2 className="section-title" id={id}>{title}</h2>
          {text.map((p) => <p key={p}>{p}</p>)}
          {facts && (
            <dl className="profile__facts">
              {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
            </dl>
          )}
          {list && <ul className="checks">{list.map((x) => <li key={x}><IconSlot name="check" /> {x}</li>)}</ul>}
        </Reveal>
        <Reveal className="split__media"><img src={photo.image} alt={photo.alt} loading="lazy" width="1000" height="667" /></Reveal>
      </div>
    </section>
  );
}

function Cards({ title, subtitle, items }) {
  return (
    <Section title={title} subtitle={subtitle}>
      <Grid count={items.length}>
        {items.map((x, i) => (
          <Reveal as="article" className={cx('info-card', x.to && 'info-card--link')} key={x.title} delay={(i % 4) * 0.06}>
            <div className="info-card__head">
              <IconSlot name={x.icon} className="info-card__icon" />
              <h3>{x.to ? <a className="card-link" href={`#/${x.to}`}>{x.title}</a> : x.title}</h3>
            </div>
            <p>{x.text}</p>
            {x.to && <More />}
          </Reveal>
        ))}
      </Grid>
    </Section>
  );
}

function Photos({ title, subtitle, items }) {
  return (
    <Section title={title} subtitle={subtitle}>
      <Grid count={items.length}>
        {items.map((x, i) => (
          <Reveal as="article" className="photo-card" key={x.title} delay={(i % 4) * 0.06}>
            <img src={x.image} alt={x.alt} loading="lazy" width="1000" height="667" />
            <div className="photo-card__body"><h3>{x.title}</h3><p>{x.text}</p></div>
          </Reveal>
        ))}
      </Grid>
    </Section>
  );
}

/** Ta'lim bosqichlari kartalari (Explorers ... Seniors). except — joriy bosqich ko'rsatilmaydi */
export function Stages({ title, subtitle, except }) {
  const items = STAGES.filter((s) => s.to !== except);
  return (
    <Section title={title} subtitle={subtitle}>
      <Grid count={items.length}>
        {items.map((s, i) => (
          <Reveal as="article" className="photo-card photo-card--link" key={s.to} delay={(i % 4) * 0.06}>
            <img src={s.image} alt={s.alt} loading="lazy" width="1000" height="667" />
            <div className="photo-card__body">
              <span className="tag">{s.age}</span>
              <h3><a className="card-link" href={`#/${s.to}`}>{s.name}</a></h3>
              <p>{s.text}</p>
              <More />
            </div>
          </Reveal>
        ))}
      </Grid>
    </Section>
  );
}

function Steps({ title, subtitle, items }) {
  return (
    <Section title={title} subtitle={subtitle}>
      <ol className={`steps steps--${items.length}`}>
        {items.map((x, i) => (
          <Reveal as="li" key={x.title} delay={i * 0.08}><h3>{x.title}</h3><p>{x.text}</p></Reveal>
        ))}
      </ol>
    </Section>
  );
}

function AccordionSection({ title, subtitle, items }) {
  return <Section title={title} subtitle={subtitle}><Accordion items={items} /></Section>;
}

function Timeline({ title, subtitle, items }) {
  return (
    <Section title={title} subtitle={subtitle}>
      <ol className="timeline">
        {items.map((x, i) => (
          <Reveal as="li" key={x.title} className={cx('timeline__item', x.to && 'info-card--link')}>
            <span className="timeline__mark">{x.year || i + 1}</span>
            <div className="timeline__card">
              <h3>{x.to ? <a className="card-link" href={`#/${x.to}`}>{x.title}</a> : x.title}</h3>
              <p>{x.text}</p>
              {x.to && <More />}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

/** Murojaat matni: ism va rasm bo'lmasa, o'rnida logotip va lavozim turadi */
function Letter({ title, text, closing, name, role, image }) {
  const id = useId();
  return (
    <section className="section section--panel" aria-labelledby={id}>
      <div className="container letter">
        <Reveal className="letter__side">
          {image ? <img className="letter__photo" src={image} alt={name || role} /> : <LogoMark withText className="letter__logo" />}
          <p className="letter__name">{name || SITE.name}</p>
          {name && <p className="letter__role">{role}</p>}
        </Reveal>
        <Reveal className="letter__body">
          <IconSlot name="quote" className="letter__quote" />
          <h2 className="section-title" id={id}>{title}</h2>
          {text.map((p) => <p key={p}>{p}</p>)}
          <p className="letter__sign">{closing}<br /><strong>{name || role}</strong></p>
        </Reveal>
      </div>
    </section>
  );
}

/** Xodimlar. teacherId berilsa, ism va rasm ustozlar ro'yxatidan olinadi */
function People({ title, subtitle, items }) {
  return (
    <Section title={title} subtitle={subtitle}>
      <Grid count={items.length}>
        {items.map((x, i) => {
          const teacher = x.teacherId && getTeacher(x.teacherId);
          const name = teacher?.name || x.name;
          const image = teacher?.image || x.image;
          const to = teacher ? `teachers/${teacher.id}` : x.to;
          const heading = name || x.role;
          return (
            <Reveal as="article" className={cx('person', to && 'info-card--link')} key={x.role} delay={i * 0.06}>
              {image ? <img className="person__img" src={image} alt={name} loading="lazy" width="120" height="120" /> : <IconSlot name={x.icon} className="person__img" />}
              <h3>{to ? <a className="card-link" href={`#/${to}`}>{heading}</a> : heading}</h3>
              {name && <p className="person__role">{x.role}</p>}
              <p>{x.text}</p>
              {to && <More />}
            </Reveal>
          );
        })}
      </Grid>
    </Section>
  );
}

function Courses({ title, subtitle, ids, onOpenCourse }) {
  return (
    <Section title={title} subtitle={subtitle}>
      <div className="courses-grid">
        {ids.map(getCourse).filter(Boolean).map((c, i) => <CourseCard key={c.id} course={c} index={i} onOpen={onOpenCourse} />)}
      </div>
    </Section>
  );
}

/** Yo'nalishlar: har birida shu yo'nalishdagi kurslar ro'yxati */
function Directions({ title, subtitle, onOpenCourse }) {
  return (
    <Section title={title} subtitle={subtitle}>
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
    </Section>
  );
}

/** Podkast sonlari; hali son chiqmagan bo'lsa — obuna bo'lish taklifi */
function Podcasts() {
  const channels = (
    <div className="soon__actions">
      <a className="btn btn--primary btn--lg" href={SITE.socials.youtube} target="_blank" rel="noopener noreferrer"><Icon name="youtube" /> {t('YouTube kanalimiz')}</a>
      <a className="btn btn--outline btn--lg" href={SITE.socials.telegram} target="_blank" rel="noopener noreferrer"><Icon name="telegram" /> {t('Telegram kanalimiz')}</a>
    </div>
  );
  if (!PODCASTS.length) {
    return (
      <Section>
        <Reveal className="soon">
          <IconSlot name="mic" className="soon__icon" />
          <h2 className="section-title">{t('Birinchi son — tez orada')}</h2>
          <p>{t("Ustozlar, bitiruvchilar va mutaxassislar bilan suhbatlashamiz. Birinchi son chiqishi bilan shu sahifada paydo bo'ladi.")}</p>
          {channels}
        </Reveal>
      </Section>
    );
  }
  return (
    <Section title={t('Barcha sonlar')}>
      <Grid count={3}>
        {PODCASTS.map((p) => (
          <Reveal as="article" className="photo-card photo-card--link" key={p.youtubeId}>
            <img src={`https://i.ytimg.com/vi/${encodeURIComponent(p.youtubeId)}/hqdefault.jpg`} alt="" loading="lazy" width="480" height="360" />
            <div className="photo-card__body">
              <span className="tag">{formatDate(p.date)}</span>
              <h3><a className="card-link" href={`https://www.youtube.com/watch?v=${encodeURIComponent(p.youtubeId)}`} target="_blank" rel="noopener noreferrer">{p.title}</a></h3>
              <p>{p.text}</p>
            </div>
          </Reveal>
        ))}
      </Grid>
      {channels}
    </Section>
  );
}

/** to — boshqa sahifaga havola; aks holda ariza formasi (comment bilan) ochiladi */
const Cta = ({ onApply, comment, ...props }) => <CtaBand {...props} onClick={props.to ? undefined : () => onApply({ comment })} />;

const TYPES = {
  split: Split,
  cards: Cards,
  photos: Photos,
  stages: Stages,
  steps: Steps,
  accordion: AccordionSection,
  timeline: Timeline,
  letter: Letter,
  people: People,
  stats: ({ title }) => <Section title={title}><Stats /></Section>,
  directions: Directions,
  courses: Courses,
  results: ({ title, subtitle, show, onOpenCourse }) => <Section title={title} subtitle={subtitle}><ResultCards show={show} onOpenCourse={onOpenCourse} /></Section>,
  testimonials: ({ onOpenCourse }) => <Section><Testimonials onOpenCourse={onOpenCourse} /></Section>,
  podcasts: Podcasts,
  cta: Cta
};

/** onOpenCourse(courseId) — kurs oynasi; onApply({ comment }) — ariza formasi */
export default function InfoPage({ sections, onOpenCourse, onApply }) {
  return sections.map(({ type, ...props }, i) => {
    const Block = TYPES[type];
    return <Block key={i} {...props} onOpenCourse={onOpenCourse} onApply={onApply} />;
  });
}
