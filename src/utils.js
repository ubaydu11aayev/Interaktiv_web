/* Umumiy yordamchi funksiyalar */
import { COURSES, TEACHERS, COURSE_CATEGORIES } from './data';

export const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** 1250000 → "1 250 000" */
export const formatNumber = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** localStorage ba'zi brauzerlarda (maxfiy rejim) xato beradi — try/catch bilan */
export const storage = {
  get(key) {
    try { return window.localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { window.localStorage.setItem(key, value); } catch { /* e'tiborsiz */ }
  }
};

export const getTeacher = (id) => TEACHERS.find((t) => t.id === id);
export const getCourse = (id) => COURSES.find((c) => c.id === id);
export const getCategoryLabel = (id) => COURSE_CATEGORIES.find((c) => c.id === id)?.label ?? '';

/** Daraja nomini CSS klassiga moslash */
export const LEVEL_CLASS = { "Boshlang'ich": 'beginner', "O'rta": 'middle', Yuqori: 'advanced' };

export const cx = (...classes) => classes.filter(Boolean).join(' ');

/** Telefon: operator kodi + raqam (9 ta raqam), +998 prefiksisiz */
export function phoneDigits(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('998') && (value.trim().startsWith('+') || digits.length > 9)) digits = digits.slice(3);
  return digits.slice(0, 9);
}

/** 901234567 → +998 (90) 123-45-67 */
export function formatPhone(d) {
  if (!d.length) return '+998 ';
  let out = `+998 (${d.slice(0, 2)}`;
  if (d.length >= 2) out += ')';
  if (d.length > 2) out += ` ${d.slice(2, 5)}`;
  if (d.length > 5) out += `-${d.slice(5, 7)}`;
  if (d.length > 7) out += `-${d.slice(7, 9)}`;
  return out;
}

/** Bo'limga silliq o'tish */
export function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
}

const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];

/** "2026-12-05" → "5-dekabr, 2026" */
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d}-${MONTHS[m - 1]}, ${y}`;
}
