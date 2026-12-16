/* Barcha sahifalar: manzil → sarlavha, banner ikonkasi va tavsifi.
   Yangi sahifa uchun: shu yerga qator, menu.js ga band, data-pages.js ga matn qo'shing. */
import { t } from './i18n';
import { MENU_TITLES } from './menu';

const LIST = {
  home: {},
  // Biz haqimizda
  history: { icon: 'clock', text: t("Markazimiz bosib o'tgan yo'l va asosiy bosqichlar.") },
  director: { icon: 'quote', text: t("Markaz rahbaridan ota-ona va o'quvchilarga murojaat.") },
  mission: { icon: 'heart', text: t('Nima uchun ishlaymiz va nimalarga amal qilamiz.') },
  about: { icon: 'school', text: t("Zamonaviy usullar, tajribali ustozlar va natijaga yo'naltirilgan ta'lim.") },
  leadership: { icon: 'users', text: t('Markaz ishini tashkil qiladigan jamoa bilan tanishing.') },
  teachers: { icon: 'graduation', text: t('Malakali va tajribali ustozlar jamoamiz bilan tanishing.') },
  rules: { icon: 'shield', text: t("O'qish hamma uchun qulay va xavfsiz bo'lishi uchun oddiy qoidalar.") },
  // Qabul
  register: { icon: 'edit', text: t("Formani to'ldiring — administratorimiz tez orada siz bilan bog'lanadi.") },
  scholarship: { icon: 'award', text: t("Iqtidorli va intiluvchan o'quvchilar uchun yordam.") },
  // Ta'lim
  courses: { icon: 'book', text: t("Tillar, IT, aniq fanlar va abituriyentlar uchun natijaga yo'naltirilgan dasturlar.") },
  explorers: { icon: 'sparkle', text: t('5–6 yosh: maktabga qiziqarli tayyorgarlik.') },
  juniors: { icon: 'edit', text: t("1–4-sinf o'quvchilari uchun mustahkam asos.") },
  middles: { icon: 'compass', text: t("5–8-sinf: yo'nalishni topish va rivojlantirish.") },
  seniors: { icon: 'graduation', text: t('9–11-sinf: universitet va kasbga tayyorgarlik.') },
  counselling: { icon: 'chat', text: t("O'quvchi va ota-onalar uchun maslahat xizmati.") },
  // Talabalar hayoti
  clubs: { icon: 'star', text: t("Darsdan tashqari vaqt ham foydali va qiziqarli o'tadi.") },
  council: { icon: 'users', text: t("O'quvchilar tashabbusi bilan ishlaydigan jamoa.") },
  gallery: { icon: 'image', text: t('Darslarimiz, tadbirlarimiz va bitiruvchilarimiz hayotidan lavhalar.') },
  summer: { icon: 'sun', text: t("Ta'tilda ham yangi bilim va yangi do'stlar.") },
  // Natijalar
  admission: { icon: 'school', text: t("Universitetga kirgan o'quvchilarimiz va tayyorgarlik yo'li.") },
  results: { icon: 'award', text: t("O'quvchilarimizning imtihon, tanlov va kasbdagi natijalari.") },
  graduates: { icon: 'graduation', text: t("Bitiruvchilarimizning yo'li va markaz haqidagi fikrlari.") },
  // Yangiliklar
  news: { icon: 'news', text: t("Markazimizdagi so'nggi yangiliklar, tadbirlar va e'lonlar.") },
  calendar: { icon: 'calendar', text: t('Testlar, tadbirlar, muddatlar va bayram kunlari.') },
  podcast: { icon: 'mic', text: t("Ta'lim, kasb va til haqida suhbatlar.") },
  // Boshqalar
  contact: { icon: 'phone', text: t("Har qanday savol yoki taklif uchun biz bilan bog'laning.") },
  family: { icon: 'heart', text: t("Ota-onalar uchun barcha kerakli ma'lumotlar bir joyda.") },
  pricing: { title: t('Narxlar'), icon: 'tag', text: t("Oylik yoki butun kurs uchun to'lov — o'zingizga qulay tarifni tanlang.") },
  faq: { title: t('Savol-javob'), icon: 'help', text: t("Eng ko'p beriladigan savollarga qisqa va aniq javoblar.") },
  privacy: { title: t('Maxfiylik siyosati'), icon: 'shield', text: t("Ma'lumotlaringizni qanday yig'amiz va ishlatamiz.") },
  terms: { title: t('Foydalanish shartlari'), icon: 'book', text: t('Saytdan foydalanish qoidalari.') },
  notfound: { title: t('Sahifa topilmadi'), icon: 'help', text: t("Bunday sahifa yo'q yoki manzili o'zgargan.") }
};

/** Sarlavha menyudagi nom bilan bir xil; menyuda yo'q sahifalarniki shu yerda yozilgan */
export const PAGES = Object.fromEntries(Object.entries(LIST).map(([id, p]) => [id, { title: MENU_TITLES[id], ...p }]));
