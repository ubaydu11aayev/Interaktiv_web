import { useEffect, useState } from 'react';
import { RESULTS, TESTIMONIALS } from '../content';
import { t } from '../i18n';
import { useSwipe } from '../hooks';
import { cx, prefersReducedMotion } from '../utils';
import { Reveal, Rich, SectionHead } from './common';
import { Icon, IconSlot } from './Icon';

const AUTOPLAY_MS = 5500;

function Stars({ rating }) {
  return (
    <div className="stars" role="img" aria-label={t('5 dan {n} yulduz', { n: rating })}>
      {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" className={i < rating ? '' : 'is-empty'} />)}
    </div>
  );
}

/** Fikrlar slayderi: avtomatik aylanadi, nuqtalar, strelkalar va swipe bilan */
function Testimonials({ onOpenCourse }) {
  const total = TESTIMONIALS.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userDriven, setUserDriven] = useState(false);

  // Har slayd o'zgarganda taymer qaytadan boshlanadi
  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, paused, total]);

  // Boshqa tabga o'tilganda to'xtatish
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const go = (i) => { setUserDriven(true); setIndex((i + total) % total); };
  const swipe = useSwipe(() => go(index + 1), () => go(index - 1));

  return (
    <Reveal
      className="testimonials"
      aria-roledescription={t('karusel')}
      aria-label={t("O'quvchilar fikrlari")}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
    >
      <h3 className="testimonials__title">{t("O'quvchilar va ota-onalar fikri")}</h3>
      <div className="testimonials__viewport" {...swipe}>
        <div className="testimonials__track" style={{ transform: `translateX(-${index * 100}%)` }} aria-live={userDriven ? 'polite' : 'off'}>
          {TESTIMONIALS.map((x, i) => (
            <figure key={x.name} className="testimonial" role="group" aria-roledescription={t('slayd')} aria-label={`${i + 1} / ${total}`} aria-hidden={i !== index}>
              <IconSlot name="quote" className="testimonial__quote" />
              <blockquote className="testimonial__text">“{x.text}”</blockquote>
              <figcaption className="testimonial__author">
                <img className="testimonial__img" src={x.image} alt={x.name} loading="lazy" width="56" height="56" />
                <div>
                  <cite className="testimonial__name">{x.name}</cite>
                  <button type="button" className="testimonial__course link-btn" aria-haspopup="dialog" tabIndex={i === index ? 0 : -1} onClick={() => onOpenCourse(x.courseId)}>{x.course}</button>
                  <Stars rating={x.rating} />
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="testimonials__controls">
        <button type="button" className="slider-btn" aria-label={t('Oldingi fikr')} onClick={() => go(index - 1)}><IconSlot name="chevronLeft" /></button>
        <div className="slider-dots" role="group" aria-label={t('Fikrni tanlash')}>
          {TESTIMONIALS.map((x, i) => (
            <button
              key={x.name}
              type="button"
              className={cx('slider-dot', i === index && 'is-active')}
              aria-label={`${i + 1}. ${x.name}`}
              aria-current={i === index}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="slider-btn" aria-label={t('Keyingi fikr')} onClick={() => go(index + 1)}><IconSlot name="chevronRight" /></button>
      </div>
    </Reveal>
  );
}

export default function Results({ onOpenCourse }) {
  return (
    <section className="section section--panel" id="results" data-nav="results" aria-labelledby="resultsTitle">
      <div className="container">
        <SectionHead
          id="resultsTitle"
          title={<Rich text={t("O'quvchilarimiz *natijalari*")} />}
          subtitle={t("Raqamlar o'zi gapiradi: har yili yuzlab o'quvchilarimiz o'z maqsadiga erishadi.")}
        />
        <div className="results-grid">
          {RESULTS.map((r, i) => (
            <Reveal as="article" key={r.name} className="result-card" delay={(i % 4) * 0.08}>
              <img className="result-card__img" src={r.image} alt={r.name} loading="lazy" width="84" height="84" />
              <span className="result-card__score">{r.result}</span>
              <h3 className="result-card__name"><button type="button" className="card-link" aria-haspopup="dialog" onClick={() => onOpenCourse(r.courseId)}>{r.name}</button></h3>
              <p className="result-card__detail">{r.detail}</p>
            </Reveal>
          ))}
        </div>
        <Testimonials onOpenCourse={onOpenCourse} />
      </div>
    </section>
  );
}
