/* Telegram bo'limi, Contact us sahifasi va Footer */
import { COURSES, SITE } from '../content';
import { t } from '../i18n';
import { CONTACT } from '../menu';
import { Reveal } from './common';
import { MessageForm } from './ContactForm';
import { Icon, IconSlot, SocialLinks } from './Icon';
import { Logo } from './Brand';
import { MapFrame } from './MapCard';

const FOOTER_LINKS = [['about', t('Markaz haqida')], ['courses', t('Kurslar')], ['pricing', t('Narxlar')], ['teachers', t("O'qituvchilar")], ['news', t('Yangiliklar')], ['faq', t('Savol-javob')]];
const YEAR = new Date().getFullYear();
const TG_CHAT = `https://t.me/${SITE.telegramUser}`;
const TG_CHANNEL = `https://t.me/${SITE.telegramChannel}`;

export function TelegramSection() {
  return (
    <section className="section" id="telegram" aria-labelledby="telegramTitle">
      <div className="container">
        <Reveal className="tg-card">
          <div className="tg-card__content">
            <IconSlot name="telegram" className="tg-card__icon" />
            <h2 className="tg-card__title" id="telegramTitle">{t("Savolingiz bormi? Telegram'da yozing!")}</h2>
            <p className="tg-card__text">
              {t("Administratorimiz ish vaqtida o'rtacha 5 daqiqada javob beradi. Kanalimizda esa foydali darslar, yangiliklar va chegirmalar haqida birinchilardan bo'lib bilib oling.")}
            </p>
            <div className="tg-card__actions">
              <a className="btn btn--accent btn--lg" href={TG_CHAT} target="_blank" rel="noopener noreferrer">
                <Icon name="telegram" /> {t("Telegram'da yozish")}
              </a>
              <a className="btn btn--ghost-light btn--lg" href={TG_CHANNEL} target="_blank" rel="noopener noreferrer">
                {t("Kanalga obuna bo'lish")}
              </a>
            </div>
          </div>
          {/* Bezak: chat ko'rinishi */}
          <div className="tg-card__chat" aria-hidden="true">
            <div className="chat-bubble chat-bubble--in">{t('Assalomu alaykum! IELTS kursi qachon boshlanadi? 🙂')}</div>
            <div className="chat-bubble chat-bubble--out">{t("Va alaykum assalom! Yangi guruh dushanba kuni 09:00 da boshlanadi. Bepul sinov darsiga yozib qo'yaymi?")}</div>
            <div className="chat-bubble chat-bubble--in">{t('Ha, albatta! 🙌')}</div>
            <div className="chat-typing"><span /><span /><span /></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const CONTACT_ITEMS = [
  { icon: 'mapPin', title: t('Manzil'), lines: [<a key="1" href={SITE.mapLink} target="_blank" rel="noopener noreferrer">{SITE.address}</a>], note: SITE.landmark },
  {
    icon: 'phone', title: t('Telefon'),
    lines: [<a key="1" href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>, <a key="2" href={`tel:${SITE.phone2Raw}`}>{SITE.phone2}</a>]
  },
  { icon: 'mail', title: t('Email'), lines: [<a key="1" href={`mailto:${SITE.email}`}>{SITE.email}</a>] },
  { icon: 'clock', title: t('Ish vaqti'), lines: [SITE.workHours], note: SITE.workHoursNote }
];

/** Contact us sahifasi: chapda xabar formasi, o'ngda xarita va aloqa ma'lumotlari */
export function Contact() {
  return (
    <section className="section section--panel" aria-label={CONTACT}>
      <div className="container contact">
        <MessageForm title={t('Xabar yuboring')} text={t("Formani to'ldiring, biz tez orada siz bilan bog'lanamiz.")} />
        <Reveal className="contact-info">
          <MapFrame />
          <div className="contact-info__body">
            <h2 className="contact__title">{t("Aloqa ma'lumotlari")}</h2>
            <ul className="contact__list">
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
            </ul>
          </div>
        </Reveal>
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
          <p>{t("Zamonaviy o'quv markazi: tillar, IT va aniq fanlar bo'yicha sifatli ta'lim. Biz bilan kelajagingizni bugun quring.")}</p>
          <div className="socials"><SocialLinks socials={SITE.socials} owner={SITE.name} /></div>
        </div>

        <nav className="footer__col" aria-label={t('Tezkor havolalar')}>
          <h3>{t('Tezkor havolalar')}</h3>
          <ul>
            {FOOTER_LINKS.map(([to, label]) => <li key={to}><a href={`#/${to}`}>{label}</a></li>)}
            <li><a href="#/register">{t("Ro'yxatdan o'tish")}</a></li>
          </ul>
        </nav>

        <nav className="footer__col" aria-label={t('Kurslar')}>
          <h3>{t('Kurslar')}</h3>
          <ul>
            {COURSES.slice(0, 7).map((c) => (
              <li key={c.id}>
                <a href="#/courses" onClick={(e) => { e.preventDefault(); onOpenCourse(c.id); }}>{c.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h3>{CONTACT}</h3>
          <ul className="footer__contacts">
            <li><Icon name="mapPin" /><a href={SITE.mapLink} target="_blank" rel="noopener noreferrer">{SITE.address}</a></li>
            <li><Icon name="phone" /><a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a></li>
            <li><Icon name="mail" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><Icon name="clock" /><span>{SITE.workHours}</span></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; {YEAR} {SITE.name}. {t('Barcha huquqlar himoyalangan.')}</p>
          <p className="footer__legal"><a href="#/privacy">{t('Maxfiylik siyosati')}</a><a href="#/terms">{t('Foydalanish shartlari')}</a></p>
        </div>
      </div>
    </footer>
  );
}
