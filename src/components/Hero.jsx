import { useCallback, useEffect, useState } from 'react';
import { HERO_SLIDES, QUICK_LINKS, SITE } from '../data';
import { useSwipe } from '../hooks';
import { cx, prefersReducedMotion } from '../utils';
import { Icon, IconSlot } from './Icon';

const AUTOPLAY_MS = 6500;

/** Bosh ekran: avtomatik almashadigan rasmli slayder + tezkor havolalar */
export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = HERO_SLIDES.length;

  const go = useCallback((i) => setIndex((i + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const swipe = useSwipe(next, prev);

  // Avtomatik almashish: hover/fokusda va yashirin tabda to'xtaydi
  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const t = setTimeout(() => { if (!document.hidden) next(); }, AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, next]);

  return (
    <section
      className="hero"
      id="home"
      data-nav="home"
      aria-roledescription="karusel"
      aria-label="Bilim Akademiyasi haqida"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      {...swipe}
    >
      <div className="hero__slides">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={s.title}
            className={cx('hero__slide', i === index && 'is-active')}
            role="group"
            aria-roledescription="slayd"
            aria-label={`${i + 1} / ${count}`}
            aria-hidden={i !== index}
          >
            <img
              className="hero__img"
              src={s.image}
              alt={s.alt}
              fetchPriority={i === 0 ? 'high' : 'low'}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
        <div className="hero__overlay" aria-hidden="true" />
      </div>

      <div className="container hero__content">
        <h1 className="visually-hidden">{SITE.name} — o'quv markazi: tillar, IT va aniq fanlar</h1>
        <div className="hero__text-wrap">
          {/* key — har slaydda matn animatsiyasi qaytadan boshlanadi */}
          <div className="hero__copy" key={index}>
            <p className="hero__title">{HERO_SLIDES[index].title}</p>
            <p className="hero__text">{HERO_SLIDES[index].text}</p>
            <div className="hero__actions">
              <a href="#register" className="btn btn--accent btn--lg">
                Bepul sinov darsiga yozilish <Icon name="arrowRight" />
              </a>
              <a href="#courses" className="btn btn--ghost-light btn--lg">Kurslarni ko'rish</a>
            </div>
          </div>
        </div>

        <ul className="quick-links" aria-label="Tezkor havolalar">
          {QUICK_LINKS.map((q) => (
            <li key={q.href}>
              <a className="quick-link" href={q.href}>
                <IconSlot name={q.icon} />
                <span>{q.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="hero__dots slider-dots" role="group" aria-label="Slaydni tanlash">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              className={cx('slider-dot', i === index && 'is-active')}
              aria-label={`${i + 1}-slayd`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
