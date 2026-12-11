import { useEffect, useRef, useState } from 'react';
import { SITE } from '../data';
import { useScrollY, useTheme } from '../hooks';
import { cx } from '../utils';
import { Icon, IconSlot } from './Icon';

export const NAV_ITEMS = [
  { id: 'home', label: 'Bosh sahifa' },
  { id: 'courses', label: 'Kurslar' },
  { id: 'pricing', label: 'Narxlar' },
  { id: 'teachers', label: 'Ustozlar' },
  { id: 'results', label: 'Natijalar' },
  { id: 'gallery', label: 'Galereya' },
  { id: 'contact', label: 'Aloqa' }
];

export function Logo({ light = false }) {
  return (
    <a href="#home" className={cx('logo', light && 'logo--light')} aria-label="Bosh sahifaga qaytish">
      <IconSlot name="graduation" className="logo__mark" />
      <span className="logo__text">{SITE.name}</span>
    </a>
  );
}

export default function Header({ activeSection }) {
  const scrolled = useScrollY() > 20;
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const burgerRef = useRef(null);
  const isDark = theme === 'dark';

  // Mobil menyu: scroll bloklash, Esc bilan yopish, desktopga o'tganda yopish
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    document.body.classList.toggle('no-scroll', menuOpen);
    if (!menuOpen) return;

    navRef.current?.querySelector('.nav__link')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { setMenuOpen(false); burgerRef.current?.focus(); }
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = (e) => e.matches && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [menuOpen]);

  // Havola bosilganda menyuni yopamiz (silliq scroll CSS'da: scroll-behavior)
  const closeOnLink = (e) => { if (e.target.closest('a')) setMenuOpen(false); };

  return (
    <>
      <header className={cx('header', scrolled && 'is-scrolled')}>
        <div className="container header__inner">
          <Logo />

          <nav className={cx('nav', menuOpen && 'is-open')} id="nav" aria-label="Asosiy menyu" ref={navRef} onClick={closeOnLink}>
            <ul className="nav__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    className={cx('nav__link', activeSection === item.id && 'is-active')}
                    href={`#${item.id}`}
                    aria-current={activeSection === item.id ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#register" className="btn btn--accent btn--block nav__cta">Ro'yxatdan o'tish</a>
          </nav>

          <div className="header__actions">
            <button
              type="button"
              className="icon-btn theme-toggle"
              onClick={toggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? "Kunduzgi rejimga o'tish" : "Tungi rejimga o'tish"}
            >
              <span className="icon-slot"><Icon name={isDark ? 'moon' : 'sun'} /></span>
            </button>
            <a href="#register" className="btn btn--accent header__cta">Ro'yxatdan o'tish</a>
            <button
              type="button"
              ref={burgerRef}
              className="burger"
              aria-label={menuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
              aria-expanded={menuOpen}
              aria-controls="nav"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>
      {menuOpen && <div className="nav-backdrop" onClick={() => setMenuOpen(false)} />}
    </>
  );
}
