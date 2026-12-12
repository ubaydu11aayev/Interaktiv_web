/* Telegram bo'limi, Aloqa + xarita, Footer va suzuvchi tugmalar */
import { COURSES, SITE } from '../data';
import { useScrollY } from '../hooks';
import { cx, prefersReducedMotion } from '../utils';
import { Reveal, SectionHead } from './common';
import { Icon, IconSlot, SocialLinks } from './Icon';
import { NAV_ITEMS } from './Header';
import { Logo } from './Brand';

const YEAR = new Date().getFullYear();
const TG_CHAT = `https://t.me/${SITE.telegramUser}`;
const TG_CHANNEL = `https://t.me/${SITE.telegramChannel}`;

export function TelegramSection() {
  return (
    <section className="section" id="telegram" data-nav="contact" aria-labelledby="telegramTitle">
      <div className="container">
        <Reveal className="tg-card">
          <div className="tg-card__content">
            <IconSlot name="telegram" className="tg-card__icon" />
            <h2 className="tg-card__title" id="telegramTitle">Savolingiz bormi? Telegram'da yozing!</h2>
            <p className="tg-card__text">
              Administratorimiz ish vaqtida o'rtacha 5 daqiqada javob beradi. Kanalimizda esa
              foydali darslar, yangiliklar va chegirmalar haqida birinchilardan bo'lib bilib oling.
            </p>
            <div className="tg-card__actions">
              <a className="btn btn--accent btn--lg" href={TG_CHAT} target="_blank" rel="noopener noreferrer">
                <Icon name="telegram" /> Telegram'da yozish
              </a>
              <a className="btn btn--ghost-light btn--lg" href={TG_CHANNEL} target="_blank" rel="noopener noreferrer">
                Kanalga obuna bo'lish
              </a>
            </div>
          </div>
          {/* Bezak: chat ko'rinishi */}
          <div className="tg-card__chat" aria-hidden="true">
            <div className="chat-bubble chat-bubble--in">Assalomu alaykum! IELTS kursi qachon boshlanadi? 🙂</div>
            <div className="chat-bubble chat-bubble--out">Va alaykum assalom! Yangi guruh dushanba kuni 09:00 da boshlanadi. Bepul sinov darsiga yozib qo'yaymi?</div>
            <div className="chat-bubble chat-bubble--in">Ha, albatta! 🙌</div>
            <div className="chat-typing"><span /><span /><span /></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const CONTACT_ITEMS = [
  { icon: 'mapPin', title: 'Manzil', lines: [SITE.address], note: SITE.landmark },
  {
    icon: 'phone', title: 'Telefon',
    lines: [<a key="1" href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>, <a key="2" href={`tel:${SITE.phone2Raw}`}>{SITE.phone2}</a>]
  },
  { icon: 'mail', title: 'Email', lines: [<a key="1" href={`mailto:${SITE.email}`}>{SITE.email}</a>] },
  { icon: 'clock', title: 'Ish vaqti', lines: [SITE.workHours], note: SITE.workHoursNote }
];

export function Contact() {
  return (
    <section className="section section--panel" id="contact" data-nav="contact" aria-labelledby="contactTitle">
      <div className="container">
        <SectionHead
          id="contactTitle"
          title={<>Bizga <span className="text-brand">tashrif buyuring</span></>}
          subtitle="Markazimizga keling — sinflarimizni ko'rsatamiz va barcha savollaringizga javob beramiz."
        />
        <div className="contact">
          <Reveal as="ul" className="contact__list">
            {CONTACT_ITEMS.map((item) => (
              <li className="contact-item" key={item.title}>
                <IconSlot name={item.icon} className="contact-item__icon" />
                <div>
                  <h3>{item.title}</h3>
                  {item.lines.map((line, i) => <p key={i}>{line}</p>)}
                  {item.note && <small>{item.note}</small>}
                </div>
              </li>
            ))}
          </Reveal>
          <Reveal className="map-card">
            <div className="map-card__head">
              <h3>Bizning manzil</h3>
              <p>{SITE.address}</p>
            </div>
            <div className="contact__map">
              <iframe
                title={`${SITE.name} joylashuvi — Google xarita`}
                src={SITE.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p className="map-card__hours">
              <Icon name="clock" />
              <span>{SITE.workHours}<br />{SITE.workHoursNote}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer({ onOpenCourse }) {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>Zamonaviy o'quv markazi: tillar, IT va aniq fanlar bo'yicha sifatli ta'lim. Biz bilan kelajagingizni bugun quring.</p>
          <div className="socials"><SocialLinks socials={SITE.socials} owner={SITE.name} /></div>
        </div>

        <nav className="footer__col" aria-label="Tezkor havolalar">
          <h3>Tezkor havolalar</h3>
          <ul>
            {NAV_ITEMS.filter((n) => n.id !== 'contact' && n.id !== 'home').map((n) => <li key={n.id}><a href={`#/${n.id}`}>{n.label}</a></li>)}
            <li><a href="#/register">Ro'yxatdan o'tish</a></li>
          </ul>
        </nav>

        <nav className="footer__col" aria-label="Kurslar">
          <h3>Kurslar</h3>
          <ul>
            {COURSES.slice(0, 7).map((c) => (
              <li key={c.id}>
                <a href="#/courses" onClick={(e) => { e.preventDefault(); onOpenCourse(c.id); }}>{c.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h3>Aloqa</h3>
          <ul className="footer__contacts">
            <li><Icon name="mapPin" /><span>{SITE.address}</span></li>
            <li><Icon name="phone" /><a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a></li>
            <li><Icon name="mail" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><Icon name="clock" /><span>{SITE.workHours}</span></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; {YEAR} {SITE.name}. Barcha huquqlar himoyalangan.</p>
          <p>Sevgi bilan yaratildi ❤️ Toshkentda</p>
        </div>
      </div>
    </footer>
  );
}

/** Pastki o'ng burchakdagi Telegram (pulse) va "Yuqoriga qaytish" tugmalari */
export function FloatingButtons() {
  const showTop = useScrollY() > 600;
  const toTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    [...document.querySelectorAll('.header .logo')].find((l) => l.offsetParent)?.focus({ preventScroll: true });
  };
  return (
    <>
      <a className="tg-float" href={TG_CHAT} target="_blank" rel="noopener noreferrer" aria-label="Telegram orqali yozish">
        <IconSlot name="telegram" />
      </a>
      <button type="button" className={cx('to-top', showTop && 'is-visible')} onClick={toTop} aria-label="Sahifa boshiga qaytish" tabIndex={showTop ? 0 : -1}>
        <IconSlot name="arrowUp" />
      </button>
    </>
  );
}
