/* Oddiy hash-router: har bir bo'lim alohida sahifa.
   Manzillar: #/home, #/courses, #/pricing ...  (GitHub Pages'da ham ishlaydi) */
import { useEffect, useState } from 'react';

export const ROUTES = ['home', 'courses', 'pricing', 'teachers', 'results', 'gallery', 'news', 'contact', 'register'];

/** "#/courses" yoki "#courses" → "courses"; sahifa bo'lmasa null */
function parse(hash) {
  const id = hash.replace(/^#\/?/, '').split(/[?#/]/)[0];
  if (!id) return 'home';
  return ROUTES.includes(id) ? id : null;
}

/** Joriy sahifa. Sahifa bo'lmagan hash (masalan #main) sahifani almashtirmaydi. */
export function useRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash) || 'home');
  useEffect(() => {
    const onHash = () => {
      const next = parse(window.location.hash);
      if (next) setRoute(next);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}

export const routeHref = (id) => `#/${id}`;

export function navigate(id) {
  if (window.location.hash === routeHref(id)) window.dispatchEvent(new HashChangeEvent('hashchange'));
  else window.location.hash = routeHref(id);
}
