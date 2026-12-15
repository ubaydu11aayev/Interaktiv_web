/* data.js dagi kontentning joriy tildagi ko'rinishi.
   Komponentlar shu fayldan oladi; tahrirlash esa faqat data.js da. */
import * as raw from './data';
import { localize } from './i18n';

export const {
  SITE, STATS, ADVANTAGES, COURSE_CATEGORIES, COURSES, PRICING_DISCOUNT, PRICING_PLANS, TEACHERS, RESULTS,
  TESTIMONIALS, GALLERY_CATEGORIES, GALLERY, HERO_SLIDES, QUICK_LINKS, NEWS, FAQ, ABOUT, LEGAL
} = localize({ ...raw });
