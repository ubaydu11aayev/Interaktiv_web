/* Umumiy yordamchi funksiyalar */
import { COURSES, TEACHERS, COURSE_CATEGORIES } from './content';
import { lang, t } from './i18n';

export { storage } from './storage';

export const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** 1250000 → "1 250 000" (inglizchada "1,250,000") */
export const formatNumber = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : ' ');

export const getTeacher = (id) => TEACHERS.find((t) => t.id === id);
export const getCourse = (id) => COURSES.find((c) => c.id === id);
export const getCategoryLabel = (id) => COURSE_CATEGORIES.find((c) => c.id === id)?.label ?? '';

/** Daraja nomini CSS klassiga moslash */
export const LEVEL_CLASS = { [t("Boshlang'ich")]: 'beginner', [t("O'rta")]: 'middle', [t('Yuqori')]: 'advanced' };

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

const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];

const LOCALE = lang === 'ru' ? 'ru-RU' : 'en-GB'; // o'zbekcha sanalar MONTHS dan olinadi

/** "2026-12-05" → "5-dekabr, 2026" / "5 декабря 2026 г." / "5 December 2026" */
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  if (lang === 'uz') return `${d}-${MONTHS[m - 1]}, ${y}`;
  return new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(y, m - 1, d));
}

/** Date → "Dekabr 2026" / "Декабрь 2026" / "December 2026" */
export function formatMonth(date) {
  const name = lang === 'uz' ? MONTHS[date.getMonth()] : new Intl.DateTimeFormat(LOCALE, { month: 'long' }).format(date);
  return `${name[0].toUpperCase()}${name.slice(1)} ${date.getFullYear()}`;
}
