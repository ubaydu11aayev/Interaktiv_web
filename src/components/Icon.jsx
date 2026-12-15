/* Inline SVG ikonkalar (tashqi kutubxonasiz) */
const ICONS = {
  graduation: { d: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/><path d="M22 10v6"/>' },
  users: { d: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
  monitor: { d: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>' },
  award: { d: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>' },
  calendar: { d: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>' },
  gift: { d: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>' },
  clock: { d: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>' },
  book: { d: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>' },
  user: { d: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>' },
  phone: { d: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>' },
  mail: { d: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>' },
  mapPin: { d: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>' },
  check: { d: '<path d="M20 6 9 17l-5-5"/>', stroke: 3 },
  x: { d: '<path d="M18 6 6 18M6 6l12 12"/>' },
  chevronLeft: { d: '<path d="m15 18-6-6 6-6"/>' },
  chevronDown: { d: '<path d="m6 9 6 6 6-6"/>' },
  arrowLeft: { d: '<path d="M19 12H5M12 19l-7-7 7-7"/>' },
  eye: { d: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>' },
  school: { d: '<path d="m3 10 9-6 9 6"/><path d="M5 9v11h14V9"/><path d="M10 20v-5h4v5"/><circle cx="12" cy="10.5" r="1.2"/>' },
  tag: { d: '<path d="M3 3h8l10 10-8 8L3 11z"/><circle cx="7.5" cy="7.5" r="1.2"/>' },
  help: { d: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-2.9 2.5-2.9 4M12 17.5v.01"/>' },
  image: { d: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>' },
  news: { d: '<path d="M4 4h13v16H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v9a2 2 0 0 1-2 2M8 8h5M8 12h5M8 16h5"/>' },
  edit: { d: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>' },
  chevronRight: { d: '<path d="m9 18 6-6-6-6"/>' },
  arrowRight: { d: '<path d="M5 12h14M12 5l7 7-7 7"/>' },
  arrowUp: { d: '<path d="M12 19V5M5 12l7-7 7 7"/>' },
  zoom: { d: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>' },
  sun: { d: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>' },
  moon: { d: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>' },
  sparkle: { fill: true, d: '<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/>' },
  heart: { fill: true, d: '<path d="M12 21s-7.5-4.6-10-9.3C.4 8.6 2.2 4.5 6 4.5c2.2 0 3.6 1.2 4.5 2.6l1.5 2 1.5-2c.9-1.4 2.3-2.6 4.5-2.6 3.8 0 5.6 4.1 4 7.2C19.5 16.4 12 21 12 21z"/>' },
  star: { fill: true, d: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>' },
  play: { fill: true, d: '<path d="M8 5v14l11-7z"/>' },
  quote: { fill: true, d: '<path d="M9.5 5C6 6.4 3.5 9.6 3.5 13.6V19h6.6v-6.4H6.9c.2-2.4 1.6-4.3 3.9-5.4L9.5 5zm10 0c-3.5 1.4-6 4.6-6 8.6V19h6.6v-6.4h-3.2c.2-2.4 1.6-4.3 3.9-5.4L19.5 5z"/>' },
  telegram: { fill: true, d: '<path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/>' },
  instagram: { d: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>' },
  youtube: { fill: true, d: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/>' },
  facebook: { fill: true, d: '<path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07"/>' },
  linkedin: { fill: true, d: '<path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>' }
};

export const SOCIAL_LABELS = { telegram: 'Telegram', instagram: 'Instagram', youtube: 'YouTube', facebook: 'Facebook', linkedin: 'LinkedIn' };

/** <Icon name="phone" /> — SVG ikonka */
export function Icon({ name, className = '' }) {
  const item = ICONS[name];
  if (!item) return null;
  const attrs = item.fill
    ? { fill: 'currentColor' }
    : { fill: 'none', stroke: 'currentColor', strokeWidth: item.stroke || 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...attrs}
      // Ikonka yo'llari — yuqoridagi statik konstantalar, foydalanuvchi ma'lumoti emas
      dangerouslySetInnerHTML={{ __html: item.d }}
    />
  );
}

/** Ikonkani markazlashtirilgan <span> ichida chiqarish */
export function IconSlot({ name, className = '' }) {
  return (
    <span className={`icon-slot ${className}`.trim()}>
      <Icon name={name} />
    </span>
  );
}

/** Havolada aniq sahifa bormi? "https://t.me/" kabi bo'sh havolalar ko'rsatilmaydi */
const hasProfile = (url) => /^https?:\/\/[^/]+\/./.test(url);

/** Ijtimoiy tarmoq havolalari ro'yxati */
export function SocialLinks({ socials = {}, owner = '' }) {
  return Object.entries(socials).filter(([, url]) => hasProfile(url)).map(([key, url]) => (
    <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${owner} — ${SOCIAL_LABELS[key] || key}`}>
      <Icon name={key} />
    </a>
  ));
}
