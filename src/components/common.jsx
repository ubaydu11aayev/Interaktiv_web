/* Umumiy kichik komponentlar: Reveal, SectionHead, Filters */
import { useEffect, useState } from 'react';
import { useInViewOnce } from '../hooks';
import { cx, prefersReducedMotion } from '../utils';

/**
 * Scroll paytida sekin paydo bo'ladigan o'rovchi.
 * Animatsiya tugagach .reveal klassi olib tashlanadi — element o'z hover effektlariga qaytadi.
 */
export function Reveal({ as: Tag = 'div', className, delay = 0, style, children, ...rest }) {
  const [ref, inView] = useInViewOnce();
  const [done, setDone] = useState(prefersReducedMotion);

  useEffect(() => {
    if (!inView || done) return;
    const t = setTimeout(() => setDone(true), 800 + delay * 1000);
    return () => clearTimeout(t);
  }, [inView, done, delay]);

  return (
    <Tag
      ref={ref}
      className={cx(className, !done && 'reveal', !done && inView && 'is-visible')}
      style={delay ? { ...style, '--delay': `${delay}s` } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Sarlavhadagi *yulduzcha* ichidagi so'zni rang bilan ajratadi: "Bizning *ustozlar*" */
export function Rich({ text, className = 'text-brand' }) {
  return text.split('*').map((part, i) => (i % 2 ? <span key={i} className={className}>{part}</span> : part));
}

/** Bo'lim sarlavhasi: kichik yorliq + sarlavha + tavsif */
export function SectionHead({ eyebrow, title, subtitle, id }) {
  return (
    <Reveal className="section-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-title" id={id}>{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}

/** Filtr tugmalari (kurslar va galereya uchun umumiy) */
export function Filters({ categories, active, onChange, label }) {
  return (
    <Reveal className="filters" role="group" aria-label={label}>
      {categories.map((c) => (
        <button
          key={c.id}
          type="button"
          className={cx('filter-btn', active === c.id && 'is-active')}
          aria-pressed={active === c.id}
          onClick={() => onChange(c.id)}
        >
          {c.label}
        </button>
      ))}
    </Reveal>
  );
}
