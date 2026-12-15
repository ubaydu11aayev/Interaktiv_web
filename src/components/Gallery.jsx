import { useState } from 'react';
import { GALLERY, GALLERY_CATEGORIES } from '../content';
import { t } from '../i18n';
import { useDialog, useSwipe } from '../hooks';
import { cx } from '../utils';
import { Filters, Reveal, Rich, SectionHead } from './common';
import { Icon, IconSlot } from './Icon';

/** Rasm yoki videoni kattalashtirib ko'rsatuvchi oyna (strelkalar, Esc, swipe) */
function Lightbox({ items, startIndex, onClose }) {
  const isOpen = items !== null;
  // Har ochilishda komponent yangi key bilan qayta yaratiladi — pozitsiya startIndex dan boshlanadi
  const [pos, setPos] = useState(startIndex);

  const [shownItems, setShownItems] = useState(items);
  if (items && items !== shownItems) setShownItems(items);
  const list = shownItems || [];

  const go = (step) => setPos((p) => (p + step + list.length) % list.length);
  const { ref, mounted, visible } = useDialog(isOpen, onClose, (e) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });
  const swipe = useSwipe(() => go(1), () => go(-1));

  if (!mounted || !list.length) return null;
  const item = list[pos] || list[0];
  const single = list.length < 2;

  return (
    <div className={cx('lightbox', visible && 'is-open')} role="dialog" aria-modal="true" aria-label={t("Galereya ko'ruvchisi")} ref={ref}>
      <div className="lightbox__backdrop" onClick={onClose} />
      <button type="button" className="lightbox__btn lightbox__close" onClick={onClose} aria-label={t('Yopish (Esc)')}><IconSlot name="x" /></button>
      {!single && (
        <button type="button" className="lightbox__btn lightbox__prev" onClick={() => go(-1)} aria-label={t('Oldingi (chap strelka)')}><IconSlot name="chevronLeft" /></button>
      )}
      <figure className="lightbox__figure">
        <div className="lightbox__media" {...swipe}>
          {/* Yopilganda (isOpen=false) video o'chadi */}
          {item.type === 'video' ? (
            isOpen && (
              <div className="lightbox__video" key={pos}>
                {item.youtubeId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.youtubeId)}?autoplay=1&rel=0`}
                    title={item.title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <video src={item.videoSrc} controls autoPlay playsInline />
                )}
              </div>
            )
          ) : (
            <img key={pos} src={item.full || item.thumb} alt={item.alt} />
          )}
        </div>
        <figcaption className="lightbox__caption">
          <span>{item.title}</span>
          <span className="lightbox__counter">{pos + 1} / {list.length}</span>
        </figcaption>
      </figure>
      {!single && (
        <button type="button" className="lightbox__btn lightbox__next" onClick={() => go(1)} aria-label={t("Keyingi (o'ng strelka)")}><IconSlot name="chevronRight" /></button>
      )}
    </div>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState({ items: null, index: 0, openId: 0 });
  const visible = GALLERY.filter((g) => filter === 'all' || g.category === filter);

  return (
    <section className="section section--panel" id="gallery" data-nav="gallery" aria-labelledby="galleryTitle">
      <div className="container">
        <SectionHead
          id="galleryTitle"
          title={<Rich text={t('Video va *rasmlar*')} />}
          subtitle={t('Darslarimiz, tadbirlarimiz va bitiruvchilarimiz hayotidan qiziqarli lahzalar.')}
        />
        <Filters categories={GALLERY_CATEGORIES} active={filter} onChange={setFilter} label={t('Galereyani saralash')} />

        <div className="gallery-grid">
          {visible.map((item, i) => {
            const isVideo = item.type === 'video';
            return (
              <Reveal
                as="button"
                type="button"
                key={`${filter}-${item.title}`}
                className={cx('gallery-item', isVideo && 'gallery-item--video', item.size && `gallery-item--${item.size}`)}
                delay={(i % 4) * 0.06}
                aria-label={`${isVideo ? t("Videoni ko'rish") : t('Rasmni kattalashtirish')}: ${item.title}`}
                onClick={() => setLightbox((s) => ({ items: visible, index: i, openId: s.openId + 1 }))}
              >
                <img src={item.thumb} alt={item.alt} loading="lazy" />
                <span className="gallery-item__overlay">
                  {isVideo ? <span className="play-btn"><Icon name="play" /></span> : <Icon name="zoom" />}
                  <span className="gallery-item__title">{item.title}</span>
                </span>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Lightbox key={lightbox.openId} items={lightbox.items} startIndex={lightbox.index} onClose={() => setLightbox((s) => ({ ...s, items: null }))} />
    </section>
  );
}
