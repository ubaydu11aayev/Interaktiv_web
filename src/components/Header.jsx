import { useEffect, useRef, useState } from 'react';
import { COURSE_CATEGORIES, SITE } from '../content';
import { t } from '../i18n';
import { useScrollY } from '../hooks';
import { cx } from '../utils';
import { Icon, SocialLinks } from './Icon';
import { Logo } from './Brand';
import LanguageSwitcher from './LanguageSwitcher';

/* Desktopda menyu ikkiga bo'linadi: chap qism — logo — o'ng qism.
   items — ochiluvchi ro'yxat; to — sahifa manzili (#/...) */
const NAV_LEFT = [
  { to: 'home', label: t('Bosh sahifa') },
  { label: t('Biz haqimizda'), items: [
    { to: 'about', label: t('Markaz haqida') },
    { to: 'teachers', label: t('Ustozlar') }
  ] },
  { label: t('Qabul'), items: [
    { to: 'register', label: t("Ro'yxatdan o'tish") },
    { to: 'pricing', label: t('Narxlar') },
    { to: 'faq', label: t('Savol-javob') }
  ] },
  { label: t("Ta'lim"), items: COURSE_CATEGORIES.map((c) => (
    c.id === 'all' ? { to: 'courses', label: t('Barcha kurslar') } : { to: `courses/${c.id}`, label: c.label }
  )) }
];
const NAV_RIGHT = [
  { to: 'results', label: t('Natijalar') },
  { label: t('Yangiliklar'), items: [
    { to: 'news', label: t("So'nggi yangiliklar") },
    { to: 'gallery', label: t('Fotogalereya') }
  ] },
  { to: 'contact', label: t('Aloqa') }
];

/** Eng yuqoridagi ingichka chiziq: telefon, email, ijtimoiy tarmoqlar (faqat desktop) */
function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <ul className="topbar__info">
          <li><Icon name="phone" /><a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a></li>
          <li><Icon name="mail" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
        </ul>
        <div className="topbar__right">
          <a className="topbar__pill" href="#/register">{t("2026–2027 o'quv yiliga qabul ochiq")}</a>
          <div className="topbar__socials"><SocialLinks socials={SITE.socials} owner={SITE.name} /></div>
        </div>
      </div>
    </div>
  );
}

const pageOf = (to) => to.split('/')[0];

function NavList({ items, active, openMenu, onToggle, className }) {
  return (
    <ul className={cx('nav__list', className)}>
      {items.map((item) => {
        if (!item.items) {
          const current = active === item.to;
          return (
            <li key={item.label}>
              <a className={cx('nav__link', current && 'is-active')} href={`#/${item.to}`} aria-current={current ? 'page' : undefined}>
                {item.label}
              </a>
            </li>
          );
        }
        const isOpen = openMenu === item.label;
        return (
          <li key={item.label} className={cx('nav__group', isOpen && 'is-open')}>
            <button
              type="button"
              className={cx('nav__link', item.items.some((s) => pageOf(s.to) === active) && 'is-active')}
              aria-expanded={isOpen}
              onClick={() => onToggle(item.label)}
            >
              {item.label} <Icon name="chevronDown" />
            </button>
            <div className="nav__drop">
              <ul>
                {item.items.map((s) => <li key={s.to}><a href={`#/${s.to}`}>{s.label}</a></li>)}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function Header({ activeSection }) {
  const scrolled = useScrollY() > 20;
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // ochiq turgan ro'yxat nomi
  const navRef = useRef(null);
  const burgerRef = useRef(null);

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

  // Ochiluvchi ro'yxat: tashqariga bosilganda yoki Esc bilan yopiladi
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e) => { if (!e.target.closest('.nav__group')) setOpenMenu(null); };
    const onKey = (e) => { if (e.key === 'Escape') setOpenMenu(null); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [openMenu]);
  const toggleMenu = (label) => setOpenMenu((m) => (m === label ? null : label));

  // Havola bosilganda menyuni yopamiz (silliq scroll CSS'da: scroll-behavior)
  const closeOnLink = (e) => { if (e.target.closest('a')) { setMenuOpen(false); setOpenMenu(null); } };

  return (
    <>
      <TopBar />
      <header className={cx('header', scrolled && 'is-scrolled')}>
        <div className="container header__inner">
          <Logo className="header__logo" />

          <nav className={cx('nav', menuOpen && 'is-open')} id="nav" aria-label={t('Asosiy menyu')} ref={navRef} onClick={closeOnLink}>
            <NavList items={NAV_LEFT} active={activeSection} openMenu={openMenu} onToggle={toggleMenu} className="nav__list--left" />
            <Logo stacked className="nav__logo" />
            <NavList items={NAV_RIGHT} active={activeSection} openMenu={openMenu} onToggle={toggleMenu} className="nav__list--right" />
            <a href="#/register" className="btn btn--accent btn--block nav__cta">{t("Ro'yxatdan o'tish")}</a>
          </nav>

          <div className="header__actions">
            <a href="#/register" className="btn btn--glass header__cta">{t("Ro'yxatdan o'tish")}</a>
            <LanguageSwitcher />
            <button
              type="button"
              ref={burgerRef}
              className="burger"
              aria-label={menuOpen ? t('Menyuni yopish') : t('Menyuni ochish')}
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
