import { useCallback, useEffect, useRef, useState } from 'react';
import { NEWS, SITE } from '../content';
import { t } from '../i18n';
import { cx, formatDate, prefersReducedMotion } from '../utils';
import { Reveal, SectionHead } from './common';
import { Icon } from './Icon';

/** Kartaning istalgan joyi bosilsa — yangilik sahifasi ochiladi (.card-link butun kartani qoplaydi) */
export function NewsCard({ item }) {
  return (
    <article className="news-card">
      <div className="news-card__media">
        <img src={item.image} alt={item.alt} loading="lazy" width="800" height="533" />
        <time className="news-card__date" dateTime={item.date}>{formatDate(item.date)}</time>
      </div>
      <div className="news-card__body">
        <h3 className="news-card__title"><a className="card-link" href={`#/news/${item.id}`}>{item.title}</a></h3>
        <p className="news-card__text">{item.excerpt}</p>
        <div className="news-card__footer">
          <span className="btn btn--primary btn--sm" aria-hidden="true">
            <Icon name="arrowRight" /> {t('Batafsil')}
          </span>
          <span className="news-card__meta">
            <span><Icon name="clock" /> {t('{n} daqiqa', { n: item.readTime })}</span>
            <span className="news-card__likes"><Icon name="heart" /> {item.likes}</span>
          </span>
        </div>
      </div>
    </article>
  );
}

/** preview — bosh sahifa uchun karusel; aks holda barcha yangiliklar to'r ko'rinishida */
export default function News({ preview = false }) {
  const trackRef = useRef(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(NEWS.length);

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

  return (
    <section className="section section--panel" id="news" data-nav="news" aria-labelledby="newsTitle">
      <div className="container">
        <SectionHead
          id="newsTitle"
          title={t('Yangiliklar')}
          subtitle={t("Markazimizning so'nggi yangiliklari, yutuqlari va tadbirlari bilan tanishing")}
        />

        <Reveal className="news-slider">
          <div
            className={cx('news-track', !preview && 'news-track--grid')}
            ref={trackRef}
            tabIndex={preview ? 0 : undefined}
            aria-label={preview ? t("Yangiliklar ro'yxati, gorizontal aylantiring") : t('Barcha yangiliklar')}
            onScroll={measure}
            onKeyDown={onKeyDown}
          >
            {NEWS.map((n) => <NewsCard key={n.id} item={n} />)}
          </div>

          {preview && pages > 1 && (
            <div className="news-dots slider-dots" role="group" aria-label={t('Yangiliklar sahifasi')}>
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={cx('slider-dot', i === page && 'is-active')}
                  aria-label={t('{n}-sahifa', { n: i + 1 })}
                  aria-current={i === page ? 'true' : undefined}
                  onClick={() => scrollToPage(i)}
                />
              ))}
            </div>
          )}
        </Reveal>

        <div className="news__more">
          {preview ? (
            <a className="btn btn--primary" href="#/news"><Icon name="book" /> {t('Barcha yangiliklar')}</a>
          ) : (
            <a className="btn btn--primary" href={`https://t.me/${SITE.telegramChannel}`} target="_blank" rel="noopener noreferrer">
              <Icon name="telegram" /> {t("Telegram kanalimizga obuna bo'ling")}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
