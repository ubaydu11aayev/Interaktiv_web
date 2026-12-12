import { SITE } from '../data';
import { Icon } from './Icon';

/** Ichki sahifalar boshidagi banner: non yo'li (breadcrumb), sarlavha va qisqa tavsif */
export function PageHeader({ title, text, image }) {
  return (
    <section className="page-hero" aria-labelledby="pageTitle">
      <div className="page-hero__bg" aria-hidden="true">
        {image && <img src={image} alt="" />}
      </div>
      <div className="container page-hero__inner">
        <nav className="breadcrumb" aria-label="Non yo'li">
          <a href="#/home">Bosh sahifa</a>
          <Icon name="chevronRight" />
          <span aria-current="page">{title}</span>
        </nav>
        <h1 className="page-hero__title" id="pageTitle">{title}</h1>
        {text && <p className="page-hero__text">{text}</p>}
      </div>
    </section>
  );
}

/** Bosh sahifa oxiridagi chaqiriq bloki */
export function CtaBand() {
  return (
    <section className="section section--panel" aria-labelledby="ctaTitle">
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
