import { SITE } from '../data';
import { Icon, IconSlot } from './Icon';

/** Ichki sahifalar boshidagi markazlashgan banner */
export function PageHeader({ title, text, icon }) {
  return (
    <section className="page-hero" aria-labelledby="pageTitle">
      <div className="container page-hero__inner">
        <IconSlot name={icon} className="page-hero__icon" />
        <h1 className="page-hero__title" id="pageTitle">{title}</h1>
        {text && <p className="page-hero__text">{text}</p>}
        <a href="#/home" className="btn btn--white"><Icon name="arrowLeft" /> Bosh sahifaga qaytish</a>
      </div>
    </section>
  );
}

/** Chaqiriq bloki */
export function CtaBand() {
  return (
    <section className="section section--panel section--cta" aria-labelledby="ctaTitle">
      <div className="container cta-band">
        <div>
          <h2 className="cta-band__title" id="ctaTitle">Bepul sinov darsiga yoziling</h2>
          <p className="cta-band__text">Darajangizni aniqlaymiz, mos guruhni tanlaymiz va birinchi darsni bepul o'tamiz.</p>
        </div>
        <div className="cta-band__actions">
          <a href="#/register" className="btn btn--accent btn--lg">Ro'yxatdan o'tish <Icon name="arrowRight" /></a>
          <a href={`tel:${SITE.phoneRaw}`} className="btn btn--ghost-light btn--lg"><Icon name="phone" /> {SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}
