import { useEffect, useRef } from 'react';
import { STATS } from '../data';
import { useCountUp, useInViewOnce } from '../hooks';
import { formatNumber, prefersReducedMotion } from '../utils';
import { Icon } from './Icon';

const HERO_POSTER = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920&q=80';

function Stat({ value, suffix, label }) {
  const [ref, inView] = useInViewOnce({ threshold: 0.6 });
  const current = useCountUp(value, inView);
  return (
    <li className="stat" ref={ref}>
      <span className="stat__value">{formatNumber(current)}{suffix}</span>
      <span className="stat__label">{label}</span>
    </li>
  );
}

export default function Hero() {
  const videoRef = useRef(null);

  // Harakatni kamaytirish so'ralgan bo'lsa — video to'xtatiladi, poster qoladi
  useEffect(() => {
    if (prefersReducedMotion) videoRef.current?.pause();
  }, []);

  return (
    <section className="hero" id="home" data-nav="home" aria-labelledby="heroTitle">
      <div className="hero__media" aria-hidden="true">
        {/* public/videos/hero.mp4 qo'shing. Video bo'lmasa poster rasm ko'rinadi. */}
        <video ref={videoRef} className="hero__video" autoPlay={!prefersReducedMotion} muted loop playsInline preload="metadata" poster={HERO_POSTER}>
          <source src={`${import.meta.env.BASE_URL}videos/hero.mp4`} type="video/mp4" />
        </video>
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        <span className="hero__badge">
          <span className="hero__badge-dot" /> 2026–2027 o'quv yili uchun qabul davom etmoqda
        </span>
        <h1 className="hero__title" id="heroTitle">
          Kelajagingizni <span className="text-accent">bugun</span> quring
        </h1>
        <p className="hero__text">
          Tajribali ustozlar, kichik guruhlar va natijaga yo'naltirilgan dasturlar bilan
          maqsadingizga tezroq erishing. Birinchi dars — bepul.
        </p>
        <div className="hero__actions">
          <a href="#register" className="btn btn--accent btn--lg">
            Bepul sinov darsiga yozilish <Icon name="arrowRight" />
          </a>
          <a href="#courses" className="btn btn--ghost-light btn--lg">Kurslarni ko'rish</a>
        </div>

        <ul className="stats" aria-label="Markaz ko'rsatkichlari">
          {STATS.map((s) => <Stat key={s.label} {...s} />)}
        </ul>
      </div>

      <a href="#why" className="hero__scroll" aria-label="Keyingi bo'limga o'tish">
        <span className="hero__scroll-mouse" />
      </a>
    </section>
  );
}
