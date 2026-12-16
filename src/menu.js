/* Menyu tuzilmasi: header, mobil menyu va sahifa sarlavhalari shu yerdan olinadi.
   to — sahifa manzili (#/...), items — bosilganda ochiladigan ro'yxat, wide — kengroq ro'yxat. */
import { t } from './i18n';

/** Barcha tillarda bir xil yoziladi — tarjima qilinmaydi */
export const CONTACT = 'Contact us';

/** Logotipdan chapdagi bandlar */
export const NAV_LEFT = [
  { to: 'home', label: t('Bosh sahifa') },
  { label: t('Biz haqimizda'), wide: true, items: [
    { to: 'history', label: t('Maktab tarixi') },
    { to: 'director', label: t("Direktor so'zi") },
    { to: 'mission', label: t('Missiya va qadriyatlar') },
    { to: 'about', label: t('Maktab profili') },
    { to: 'leadership', label: t('Rahbariyat') },
    { to: 'teachers', label: t("O'qituvchilar") },
    { to: 'rules', label: t('Qoidalar') }
  ] },
  { label: t('Qabul'), items: [
    { to: 'register', label: t('Ariza topshirish') },
    { to: 'scholarship', label: t('Stipendiya') }
  ] },
  { label: t("Ta'lim"), items: [
    { to: 'courses', label: t("Umumiy ta'lim") },
    { to: 'explorers', label: 'Explorers' },
    { to: 'juniors', label: 'Juniors' },
    { to: 'middles', label: 'Middles' },
    { to: 'seniors', label: 'Seniors' },
    { to: 'counselling', label: t('School counselling') }
  ] },
  { label: t('Talabalar hayoti'), wide: true, items: [
    { to: 'clubs', label: t("To'garak va faoliyatlar") },
    { to: 'council', label: t("O'quvchilar kengashi (SU)") },
    { to: 'gallery', label: t('Fotogalereya') },
    { to: 'summer', label: t('Yozgi dastur') }
  ] }
];

/** Logotipdan o'ngdagi bandlar */
export const NAV_RIGHT = [
  { label: t('Natijalar'), items: [
    { to: 'admission', label: t('Universitetga qabul') },
    { to: 'results', label: t("O'quvchi yutuqlari") },
    { to: 'graduates', label: t('Bitiruvchilar') }
  ] },
  { label: t('Yangiliklar'), items: [
    { to: 'news', label: t("So'nggi yangiliklar") },
    { to: 'calendar', label: t('Tadbir kalendari') },
    { to: 'podcast', label: 'Interactive Podcast' }
  ] },
  { to: 'contact', label: CONTACT }
];

/** Menyuning o'ng chetidagi tugma */
export const PORTAL = { to: 'family', label: t('Oila portali') };

/** { history: "Maktab tarixi", ... } — sahifa sarlavhasi menyudagi nom bilan bir xil bo'lishi uchun */
export const MENU_TITLES = Object.fromEntries(
  [...NAV_LEFT, ...NAV_RIGHT, PORTAL].flatMap((i) => i.items || i).map((i) => [i.to, i.label])
);
