import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE } from '../content';
import { lang, LANGS, setLanguage, t } from '../i18n';
import { NAV_LEFT, NAV_RIGHT, PORTAL } from '../menu';
import { useScrollY } from '../hooks';
import { cx } from '../utils';
import { Icon, IconSlot, SocialLinks } from './Icon';
import { Logo } from './Brand';
import Flag from './Flag';

const DESKTOP = '(min-width: 1200px)'; // styles.css dagi header breakpointi bilan bir xil
const LANG_MENU = 'lang';

/** Eng yuqoridagi ingichka chiziq: telefon, email, qabul e'loni, ijtimoiy tarmoqlar */
function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <ul className="topbar__info">
          <li><a href={`tel:${SITE.phoneRaw}`}><Icon name="phoneSolid" /> <span>{SITE.phone}</span></a></li>
          <li><a href={`mailto:${SITE.email}`}><Icon name="mailSolid" /> <span>{SITE.email}</span></a></li>
        </ul>
        <div className="topbar__right">
          <a className="topbar__pill" href="#/register">{t("2026–2027 o'quv yiliga qabul ochiq")}</a>
          <div className="topbar__socials"><SocialLinks socials={SITE.socials} owner={SITE.name} /></div>
        </div>
      </div>
    </div>
  );
}

/** Bosilganda ochiladigan band: desktopda — pastga tushadigan ro'yxat, mobilda — akkordeon */
function NavGroup({ id, label, title, open, onToggle, className, children }) {
  return (
    <li className={cx('nav__group', open && 'is-open', className)}>
      <button type="button" className="nav__link" aria-expanded={open} aria-controls={`menu-${id}`} aria-label={title} onClick={() => onToggle(id)}>
        <span className="nav__label">{label}</span> <Icon name="chevronBold" />
      </button>
      <ul className="nav__drop" id={`menu-${id}`} hidden={!open}>{children}</ul>
    </li>
  );
}

export default function Header({ activeSection }) {
  const scrolled = useScrollY() > 20;
  const [menuOpen, setMenuOpen] = useState(false); // mobil menyu
  const [openGroup, setOpenGroup] = useState(null); // ochiq turgan ro'yxat
  const navRef = useRef(null);
  const closeRef = useRef(null);
  const burgerRef = useRef(null);

  const closeAll = useCallback(() => { setMenuOpen(false); setOpenGroup(null); }, []);
  const toggleGroup = (id) => setOpenGroup((g) => (g === id ? null : id));

  // Mobil menyu: orqadagi sahifa qo'zg'almaydi; Esc yoki keng ekranga o'tish menyuni yopadi
  useEffect(() => {
    if (!menuOpen) return;
    const behind = document.querySelectorAll('#main, .footer, .topbar');
    const burger = burgerRef.current;
    document.body.classList.add('no-scroll');
    behind.forEach((el) => { el.inert = true; });
    closeRef.current?.focus();

    const onKey = (e) => { if (e.key === 'Escape') closeAll(); };
    const mq = window.matchMedia(DESKTOP);
    const onMq = (e) => { if (e.matches) closeAll(); };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.body.classList.remove('no-scroll');
      behind.forEach((el) => { el.inert = false; });
      burger?.focus({ preventScroll: true });
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [menuOpen, closeAll]);

  // Desktopdagi ro'yxat: tashqariga bosilganda, fokus chiqib ketganda yoki Esc bilan yopiladi
  useEffect(() => {
    if (!openGroup || menuOpen) return;
    const onOutside = (e) => { if (!e.target.closest?.('.nav__group.is-open')) setOpenGroup(null); };
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      navRef.current?.querySelector('[aria-expanded="true"]')?.focus();
      setOpenGroup(null);
    };
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [openGroup, menuOpen]);

  const link = ({ to, label }, className) => (
    <a className={className} href={`#/${to}`} aria-current={activeSection === to ? 'page' : undefined}>{label}</a>
  );
  const renderItem = (item) => (item.items ? (
    <NavGroup key={item.label} id={item.items[0].to} label={item.label} className={item.wide && 'nav__group--wide'} open={openGroup === item.items[0].to} onToggle={toggleGroup}>
      {item.items.map((s) => <li key={s.to}>{link(s)}</li>)}
    </NavGroup>
  ) : <li key={item.to}>{link(item, 'nav__link')}</li>);

  const language = LANGS.find((l) => l.id === lang).label;

  return (
    <>
      <TopBar />
      <header className={cx('header', scrolled && 'is-scrolled')}>
        <div className="container header__inner">
          <Logo className="header__logo" />

          {/* Havola bosilganda menyu yopiladi */}
          <nav className={cx('nav', menuOpen && 'is-open')} id="nav" aria-label={t('Asosiy menyu')} ref={navRef} onClick={(e) => { if (e.target.closest('a')) closeAll(); }}>
            <div className="nav__head">
              <Logo />
              <button type="button" className="nav__close" ref={closeRef} aria-label={t('Menyuni yopish')} onClick={closeAll}><IconSlot name="xBold" /></button>
            </div>
            <ul className="nav__list">
              {NAV_LEFT.map(renderItem)}
              <li className="nav__logo"><Logo stacked /></li>
              {NAV_RIGHT.map(renderItem)}
              <li className="nav__portal">{link(PORTAL)}</li>
              <NavGroup
                id={LANG_MENU}
                className="nav__group--lang"
                label={<><Flag id={lang} /> {language}</>}
                title={`${t('Tilni tanlash')}: ${language}`}
                open={openGroup === LANG_MENU}
                onToggle={toggleGroup}
              >
                {LANGS.map((l) => (
                  <li key={l.id}>
                    <button type="button" lang={l.id} aria-current={l.id === lang ? 'true' : undefined} onClick={() => { closeAll(); setLanguage(l.id); }}>
                      <Flag id={l.id} /> {l.label}
                    </button>
                  </li>
                ))}
              </NavGroup>
            </ul>
          </nav>

          <button type="button" ref={burgerRef} className="burger" aria-label={t('Menyuni ochish')} aria-expanded={menuOpen} aria-controls="nav" onClick={() => setMenuOpen(true)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}
