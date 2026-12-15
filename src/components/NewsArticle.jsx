import { useState } from 'react';
import { NEWS } from '../content';
import { t } from '../i18n';
import { cx, formatDate, storage } from '../utils';
import { Reveal, SectionHead } from './common';
import { Icon } from './Icon';
import { NewsCard } from './News';

const LIKES_KEY = 'ie-likes';
const readLikes = () => (storage.get(LIKES_KEY) || '').split(',').filter(Boolean);

/** Yoqtirish tugmasi: tanlov shu brauzerda saqlanadi */
function LikeButton({ item }) {
  const [liked, setLiked] = useState(() => readLikes().includes(item.id));
  const toggle = () => {
    const others = readLikes().filter((id) => id !== item.id);
    storage.set(LIKES_KEY, (liked ? others : [...others, item.id]).join(','));
    setLiked(!liked);
  };
  return (
    <button type="button" className={cx('btn btn--outline article__like', liked && 'is-liked')} aria-pressed={liked} aria-label={t('Yoqdi')} onClick={toggle}>
      <Icon name="heart" /> {item.likes + (liked ? 1 : 0)}
    </button>
  );
}

function ShareButtons({ title }) {
  const [copied, setCopied] = useState(false);
  const url = window.location.href;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt(t('Havoladan nusxa oling:'), url);
    }
  };
  return (
    <>
      <a className="btn btn--outline" href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer">
        <Icon name="telegram" /> {t('Ulashish')}
      </a>
      <button type="button" className="btn btn--outline" onClick={copy}>
        {copied && <Icon name="check" />} <span aria-live="polite">{copied ? t('Nusxa olindi') : t('Havolani nusxalash')}</span>
      </button>
    </>
  );
}

/** Bitta yangilikning to'liq sahifasi: #/news/n1 */
export default function NewsArticle({ item }) {
  const related = NEWS.filter((n) => n.id !== item.id).slice(0, 3);
  return (
    <>
      <section className="section section--panel">
        <div className="container">
          <article className="article">
            <img className="article__img" src={item.image.replace('w=800', 'w=1400')} alt={item.alt} width="1400" height="788" />
            <p className="article__meta">
              <span><Icon name="calendar" /> <time dateTime={item.date}>{formatDate(item.date)}</time></span>
              <span><Icon name="clock" /> {t("O'qish vaqti: {n} daqiqa", { n: item.readTime })}</span>
            </p>
            <p className="article__lead">{item.excerpt}</p>
            {item.body.map((p) => <p key={p}>{p}</p>)}
            <div className="article__actions">
              <LikeButton item={item} />
              <ShareButtons title={item.title} />
            </div>
          </article>
        </div>
      </section>

      <section className="section section--panel" aria-labelledby="relatedTitle">
        <div className="container">
          <SectionHead id="relatedTitle" title={t('Boshqa yangiliklar')} />
          <Reveal className="news-track news-track--grid">
            {related.map((n) => <NewsCard key={n.id} item={n} />)}
          </Reveal>
        </div>
      </section>
    </>
  );
}
