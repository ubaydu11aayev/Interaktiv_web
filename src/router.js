/* Oddiy hash-router: har bir bo'lim alohida sahifa.
   Manzillar: #/home, #/courses, #/courses/tillar ...  (GitHub Pages'da ham ishlaydi) */
import { useEffect, useState } from 'react';

export const ROUTES = ['home', 'about', 'courses', 'pricing', 'teachers', 'results', 'gallery', 'news', 'faq', 'contact', 'register'];

/** "#/courses/tillar" → { id: "courses", param: "tillar" }; sahifa bo'lmasa null */
function parse(hash) {
  const [id, param = ''] = hash.replace(/^#\/?/, '').split(/[?#]/)[0].split('/');
  if (!id) return { id: 'home', param: '' };
  return ROUTES.includes(id) ? { id, param } : null;
}

/** Joriy sahifa. Sahifa bo'lmagan hash (masalan #main) sahifani almashtirmaydi. */
export function useRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash) || { id: 'home', param: '' });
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

export function navigate(id) {
  window.location.hash = `#/${id}`;
}
