/* =========================================================================
   TILLAR: o'zbekcha (asosiy), ruscha, inglizcha.
   Kalit — o'zbekcha matnning o'zi: t("Kurslar") → "Курсы".
   Tarjimalar: src/locales/ru.js va src/locales/en.js.
   Tarjimasi topilmagan matn o'zbekcha ko'rinadi (sayt buzilmaydi).
   ========================================================================= */
import { storage } from './storage';

export const LANGS = [
  { id: 'uz', label: "O'zbekcha", short: 'UZ' },
  { id: 'ru', label: 'Русский', short: 'RU' },
  { id: 'en', label: 'English', short: 'EN' }
];
const LOADERS = { ru: () => import('./locales/ru.js'), en: () => import('./locales/en.js') };
const KEY = 'ie-lang';
const isLang = (id) => LANGS.some((l) => l.id === id);

/** Til: ?lang=ru havolasi → oldin tanlangan til → o'zbekcha */
function detect() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isLang(fromUrl)) { storage.set(KEY, fromUrl); return fromUrl; }
  const saved = storage.get(KEY);
  return isLang(saved) ? saved : 'uz';
}

export let lang = 'uz';
let dict = {};
let plural = null;

/** App yuklanishidan OLDIN chaqiriladi (main.jsx) */
export async function initLanguage() {
  const id = detect();
  if (LOADERS[id]) {
    try {
      dict = (await LOADERS[id]()).default;
      lang = id;
      plural = new Intl.PluralRules(id);
    } catch (err) {
      console.error('Til fayli yuklanmadi:', err);
    }
  }
  document.documentElement.lang = lang;
}

/** Tilni almashtirish: tanlov saqlanadi va sahifa shu joyida qayta ochiladi */
export function setLanguage(id) {
  if (id === lang) return;
  storage.set(KEY, id);
  const url = new URL(window.location.href);
  url.searchParams.delete('lang');
  window.history.replaceState(null, '', url);
  window.location.reload();
}

/**
 * Tarjima. O'zgaruvchilar: t("{n} daqiqa", { n: 5 }).
 * Songa bog'liq shakllar lug'atda obyekt: { one: "{n} минута", few: "{n} минуты", many: "{n} минут" }
 */
export function t(text, vars) {
  let out = Object.hasOwn(dict, text) ? dict[text] : text;
  if (typeof out === 'object') out = out[plural.select(Number(vars?.n))] ?? out.other ?? out.many;
  return vars ? out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : out;
}

/** Kontent matni: to'g'ridan-to'g'ri tarjima yoki "6 oy" → "{n} oy" ko'rinishidagi shablon */
function content(text) {
  if (lang === 'uz' || Object.hasOwn(dict, text)) return t(text);
  const m = /^(\d+) (.+)$/.exec(text);
  return m && Object.hasOwn(dict, `{n} ${m[2]}`) ? t(`{n} ${m[2]}`, { n: m[1] }) : text;
}

/** Jadval: faqat hafta kunlari tarjima qilinadi, vaqtni bemalol o'zgartirish mumkin */
const days = (text) => text.replace(/\b(Du|Se|Chor|Pay|Ju|Sha|Yak)\b/g, (d) => t(d));

/** data.js dagi barcha matnlarni joriy tilga o'giradi (rasm, havola va id'lar o'zgarmaydi) */
export function localize(value) {
  if (typeof value === 'string') return content(value);
  if (Array.isArray(value)) return value.map(localize);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => {
      if (k === 'id') return [k, v];
      return [k, k === 'schedule' ? v.map(days) : localize(v)];
    }));
  }
  return value;
}
