import { useEffect, useState } from 'react';
import { RESULTS, TESTIMONIALS } from '../data';
import { useSwipe } from '../hooks';
import { cx, prefersReducedMotion } from '../utils';
import { Reveal, SectionHead } from './common';
import { Icon, IconSlot } from './Icon';

const AUTOPLAY_MS = 5500;

function Stars({ rating }) {
  return (
    <div className="stars" role="img" aria-label={`5 dan ${rating} yulduz`}>
      {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" className={i < rating ? '' : 'is-empty'} />)}
    </div>
  );
}

/** Fikrlar slayderi: avtomatik aylanadi, nuqtalar, strelkalar va swipe bilan */
function Testimonials() {
  const total = TESTIMONIALS.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userDriven, setUserDriven] = useState(false);

  // Har slayd o'zgarganda taymer qaytadan boshlanadi
  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => clearTimeout(t);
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
      aria-roledescription="karusel"
      aria-label="O'quvchilar fikrlari"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
    >
      <h3 className="testimonials__title">O'quvchilar va ota-onalar fikri</h3>
      <div className="testimonials__viewport" {...swipe}>
        <div className="testimonials__track" style={{ transform: `translateX(-${index * 100}%)` }} aria-live={userDriven ? 'polite' : 'off'}>
          {TESTIMONIALS.map((t, i) => (
            <figure key={t.name} className="testimonial" role="group" aria-roledescription="slayd" aria-label={`${i + 1} / ${total}`} aria-hidden={i !== index}>
              <IconSlot name="quote" className="testimonial__quote" />
              <blockquote className="testimonial__text">“{t.text}”</blockquote>
              <figcaption className="testimonial__author">
                <img className="testimonial__img" src={t.image} alt={t.name} loading="lazy" width="56" height="56" />
                <div>
                  <cite className="testimonial__name">{t.name}</cite>
                  <span className="testimonial__course">{t.course}</span>
                  <Stars rating={t.rating} />
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="testimonials__controls">
        <button type="button" className="slider-btn" aria-label="Oldingi fikr" onClick={() => go(index - 1)}><IconSlot name="chevronLeft" /></button>
        <div className="slider-dots" role="group" aria-label="Fikrni tanlash">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.name}
              type="button"
              className={cx('slider-dot', i === index && 'is-active')}
              aria-label={`${i + 1}-fikr: ${t.name}`}
              aria-current={i === index}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="slider-btn" aria-label="Keyingi fikr" onClick={() => go(index + 1)}><IconSlot name="chevronRight" /></button>
      </div>
    </Reveal>
  );
}

export default function Results() {
  return (
    <section className="section" id="results" data-nav="results" aria-labelledby="resultsTitle">
      <div className="container">
        <SectionHead
          id="resultsTitle"
          eyebrow="Muvaffaqiyat tarixi"
          title={<>O'quvchilarimiz <span className="text-brand">natijalari</span></>}
          subtitle="Raqamlar o'zi gapiradi: har yili yuzlab o'quvchilarimiz o'z maqsadiga erishadi."
        />
        <div className="results-grid">
          {RESULTS.map((r, i) => (
            <Reveal as="article" key={r.name} className="result-card" delay={(i % 4) * 0.08}>
              <img className="result-card__img" src={r.image} alt={r.name} loading="lazy" width="84" height="84" />
              <span className="result-card__score">{r.result}</span>
              <h3 className="result-card__name">{r.name}</h3>
              <p className="result-card__detail">{r.detail}</p>
            </Reveal>
          ))}
        </div>
        <Testimonials />
      </div>
    </section>
  );
}
