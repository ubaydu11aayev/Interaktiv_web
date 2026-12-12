import { useCallback, useEffect, useRef, useState } from 'react';
import { NEWS, SITE } from '../data';
import { useDialog } from '../hooks';
import { cx, formatDate, prefersReducedMotion } from '../utils';
import { Reveal, SectionHead } from './common';
import { Icon, IconSlot } from './Icon';

function NewsCard({ item, onOpen }) {
  return (
    <article className="news-card">
      <div className="news-card__media">
        <img src={item.image} alt={item.alt} loading="lazy" width="800" height="533" />
        <time className="news-card__date" dateTime={item.date}>{formatDate(item.date)}</time>
      </div>
      <div className="news-card__body">
        <h3 className="news-card__title">{item.title}</h3>
        <p className="news-card__text">{item.excerpt}</p>
        <div className="news-card__footer">
          <button type="button" className="btn btn--primary btn--sm" onClick={() => onOpen(item.id)}>
            <Icon name="arrowRight" /> Batafsil
          </button>
          <span className="news-card__meta">
            <span><Icon name="clock" /> {item.readTime} daqiqa</span>
            <span className="news-card__likes"><Icon name="heart" /> {item.likes}</span>
          </span>
        </div>
      </div>
    </article>
  );
}

function NewsModal({ item, onClose }) {
  const { ref, mounted, visible } = useDialog(Boolean(item), onClose);
  // Yopilish animatsiyasi davomida oxirgi yangilik ko'rinib tursin
  const [shown, setShown] = useState(item);
  if (item && item !== shown) setShown(item);
  if (!mounted || !shown) return null;

  return (
    <div className={cx('modal', visible && 'is-open')} role="dialog" aria-modal="true" aria-labelledby="newsModalTitle" ref={ref}>
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__dialog">
        <button type="button" className="modal__close icon-btn" onClick={onClose} aria-label="Oynani yopish">
          <IconSlot name="x" />
        </button>
        <div className="modal__hero">
          <img src={shown.image} alt={shown.alt} />
          <div className="modal__hero-text">
            <time className="badge news-badge" dateTime={shown.date}>{formatDate(shown.date)}</time>
            <h2 id="newsModalTitle">{shown.title}</h2>
          </div>
        </div>
        <div className="modal__body">
          {shown.body.map((p) => <p className="news-modal__p" key={p}>{p}</p>)}
          <div className="modal__actions">
            <a className="btn btn--accent btn--lg" href="#/register" onClick={onClose}>
              Ro'yxatdan o'tish <Icon name="arrowRight" />
            </a>
            <button type="button" className="btn btn--outline btn--lg" onClick={onClose}>Yopish</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Yangiliklar: gorizontal karusel (scroll-snap) + nuqtalar + "Batafsil" oynasi */
/** preview — bosh sahifa uchun karusel; aks holda barcha yangiliklar to'r ko'rinishida */
export default function News({ preview = false }) {
  const trackRef = useRef(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(NEWS.length);
  const [openId, setOpenId] = useState(null);

  // Ekranda nechta karta sig'ishiga qarab sahifalar soni va joriy sahifa
  const measure = useCallback(() => {
    const el = trackRef.current;
    const card = el?.firstElementChild;
    if (!card) return;
    const step = card.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);
    const perView = Math.max(1, Math.round(el.clientWidth / step));
    setPages(Math.max(1, NEWS.length - perView + 1));
    setPage(Math.round(el.scrollLeft / step));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const scrollToPage = (i) => {
    const el = trackRef.current;
    const card = el.firstElementChild;
    const step = card.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);
    el.scrollTo({ left: i * step, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); scrollToPage(Math.min(page + 1, pages - 1)); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); scrollToPage(Math.max(page - 1, 0)); }
  };

  const closeNews = useCallback(() => setOpenId(null), []);

  return (
    <section className="section section--panel" id="news" data-nav="news" aria-labelledby="newsTitle">
      <div className="container">
        <SectionHead
          id="newsTitle"
          title="Yangiliklar"
          subtitle="Markazimizning so'nggi yangiliklari, yutuqlari va tadbirlari bilan tanishing"
        />

        <Reveal className="news-slider">
          <div
            className={cx('news-track', !preview && 'news-track--grid')}
            ref={trackRef}
            tabIndex={preview ? 0 : undefined}
            aria-label={preview ? "Yangiliklar ro'yxati, gorizontal aylantiring" : "Barcha yangiliklar"}
            onScroll={measure}
            onKeyDown={onKeyDown}
          >
            {NEWS.map((n) => <NewsCard key={n.id} item={n} onOpen={setOpenId} />)}
          </div>

          {preview && pages > 1 && (
            <div className="news-dots slider-dots" role="group" aria-label="Yangiliklar sahifasi">
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={cx('slider-dot', i === page && 'is-active')}
                  aria-label={`${i + 1}-sahifa`}
                  aria-current={i === page ? 'true' : undefined}
                  onClick={() => scrollToPage(i)}
                />
              ))}
            </div>
          )}
        </Reveal>

        <div className="news__more">
          {preview ? (
            <a className="btn btn--primary" href="#/news"><Icon name="book" /> Barcha yangiliklar</a>
          ) : (
            <a className="btn btn--primary" href={`https://t.me/${SITE.telegramChannel}`} target="_blank" rel="noopener noreferrer">
              <Icon name="telegram" /> Telegram kanalimizga obuna bo'ling
            </a>
          )}
        </div>
      </div>

      <NewsModal item={openId ? NEWS.find((n) => n.id === openId) : null} onClose={closeNews} />
    </section>
  );
}
