/* data.js va data-pages.js dagi kontentning joriy tildagi ko'rinishi.
   Komponentlar shu fayldan oladi; tahrirlash esa faqat data fayllarida. */
import * as raw from './data';
import * as rawPages from './data-pages';
import { localize } from './i18n';

export const {
  SITE, STATS, ADVANTAGES, COURSE_CATEGORIES, COURSES, PRICING_DISCOUNT, PRICING_PLANS, TEACHERS, RESULTS,
  TESTIMONIALS, GALLERY_CATEGORIES, GALLERY, HERO_SLIDES, QUICK_LINKS, NEWS, FAQ, LEGAL,
  STAGES, EVENT_TYPES, EVENTS, PODCASTS, PAGE_SECTIONS
} = localize({ ...raw, ...rawPages });
