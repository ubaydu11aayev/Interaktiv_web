import { SITE } from '../content';
import { t } from '../i18n';
import { cx } from '../utils';
import { Icon, IconSlot } from './Icon';

/** Ichki sahifalar boshidagi markazlashgan banner.
    parent — yuqori bo'lim ({ to, title }): yangilik yoki ustoz sahifasida orqaga qaytish uchun */
export function PageHeader({ title, text, icon, parent }) {
  return (
    <section className={cx('page-hero', parent && 'page-hero--detail')} aria-labelledby="pageTitle">
      <div className="container page-hero__inner">
        {parent ? (
          <nav className="crumbs" aria-label={t('Siz shu yerdasiz')}>
            <a href="#/home">{t('Bosh sahifa')}</a><Icon name="chevronRight" /><a href={`#/${parent.to}`}>{parent.title}</a>
          </nav>
        ) : <IconSlot name={icon} className="page-hero__icon" />}
        <h1 className="page-hero__title" id="pageTitle">{title}</h1>
        {text && <p className="page-hero__text">{text}</p>}
        <a href={`#/${parent ? parent.to : 'home'}`} className="btn btn--white">
          <Icon name="arrowLeft" /> {parent ? parent.title : t('Bosh sahifaga qaytish')}
        </a>
      </div>
    </section>
  );
}

/** Chaqiriq bloki. onClick berilsa, havola o'rniga shu amal bajariladi (arizani oldindan to'ldirish uchun) */
export function CtaBand({
  title = t('Bepul sinov darsiga yoziling'),
  text = t("Darajangizni aniqlaymiz, mos guruhni tanlaymiz va birinchi darsni bepul o'tamiz."),
  button = t("Ro'yxatdan o'tish"),
  to = 'register',
  onClick
}) {
  return (
    <section className="section section--panel section--cta" aria-labelledby="ctaTitle">
      <div className="container cta-band">
        <div>
          <h2 className="cta-band__title" id="ctaTitle">{title}</h2>
          <p className="cta-band__text">{text}</p>
        </div>
        <div className="cta-band__actions">
          <a href={`#/${to}`} className="btn btn--accent btn--lg" onClick={onClick && ((e) => { e.preventDefault(); onClick(); })}>{button} <Icon name="arrowRight" /></a>
          <a href={`tel:${SITE.phoneRaw}`} className="btn btn--ghost-light btn--lg"><Icon name="phone" /> {SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}
