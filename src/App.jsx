import { useCallback, useEffect, useRef, useState } from 'react';
import { LEGAL, NEWS, SITE } from './content';
import { t } from './i18n';
import { navigate, useRoute } from './router';
import { getCourse, getTeacher } from './utils';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Courses from './components/Courses';
import CourseModal from './components/CourseModal';
import Pricing from './components/Pricing';
import Teachers from './components/Teachers';
import Results from './components/Results';
import Gallery from './components/Gallery';
import News from './components/News';
import NewsArticle from './components/NewsArticle';
import TeacherPage from './components/TeacherPage';
import LegalPage from './components/LegalPage';
import Faq from './components/Faq';
import ContactForm from './components/ContactForm';
import RegisterForm from './components/RegisterForm';
import { CtaBand, PageHeader } from './components/PageHeader';
import { Contact, Footer, TelegramSection } from './components/ContactSections';

/* Har bir bo'lim — alohida sahifa: sarlavha, tavsif va banner ikonkasi */
const PAGES = {
  home: { title: t('Bosh sahifa') },
  about: { title: t('Markaz haqida'), icon: 'school', text: t("Zamonaviy usullar, tajribali ustozlar va natijaga yo'naltirilgan ta'lim.") },
  courses: { title: t('Kurslar'), icon: 'book', text: t("Tillar, IT, aniq fanlar va abituriyentlar uchun natijaga yo'naltirilgan dasturlar.") },
  pricing: { title: t('Narxlar'), icon: 'tag', text: t("Oylik yoki butun kurs uchun to'lov — o'zingizga qulay tarifni tanlang.") },
  teachers: { title: t('Ustozlar'), icon: 'users', text: t('Malakali va tajribali ustozlar jamoamiz bilan tanishing.') },
  results: { title: t('Natijalar'), icon: 'award', text: t("O'quvchilarimizning yutuqlari va fikrlari.") },
  gallery: { title: t('Galereya'), icon: 'image', text: t('Darslarimiz, tadbirlarimiz va bitiruvchilarimiz hayotidan lavhalar.') },
  news: { title: t('Yangiliklar'), icon: 'news', text: t("Markazimizdagi so'nggi yangiliklar, tadbirlar va e'lonlar.") },
  faq: { title: t('Savol-javob'), icon: 'help', text: t("Eng ko'p beriladigan savollarga qisqa va aniq javoblar.") },
  contact: { title: t('Aloqa'), icon: 'phone', text: t("Har qanday savol yoki taklif uchun biz bilan bog'laning.") },
  register: { title: t("Ro'yxatdan o'tish"), icon: 'edit', text: t("Formani to'ldiring — administratorimiz tez orada siz bilan bog'lanadi.") },
  privacy: { title: t('Maxfiylik siyosati'), icon: 'book', text: t("Ma'lumotlaringizni qanday yig'amiz va ishlatamiz.") },
  terms: { title: t('Foydalanish shartlari'), icon: 'book', text: t('Saytdan foydalanish qoidalari.') },
  notfound: { title: t('Sahifa topilmadi'), icon: 'help', text: t("Bunday sahifa yo'q yoki manzili o'zgargan.") }
};

/** Manzilga qarab sahifa: bo'lim, bitta yangilik/ustoz yoki "topilmadi" */
function resolvePage({ id, param }) {
  if (param && (id === 'news' || id === 'teachers')) {
    const item = id === 'news' ? NEWS.find((n) => n.id === param) : getTeacher(param);
    if (!item) return { id: 'notfound', page: PAGES.notfound };
    return {
      id, item,
      page: id === 'news'
        ? { title: item.title, description: item.excerpt, parent: { to: id, title: PAGES[id].title } }
        : { title: item.name, text: item.subject, description: item.bio, parent: { to: id, title: PAGES[id].title } }
    };
  }
  return { id, page: PAGES[id] };
}

export default function App() {
  const current = useRoute();
  const { id: route, page, item } = resolvePage(current);
  const { param } = current;
  const [openCourseId, setOpenCourseId] = useState(null);
  const [prefill, setPrefill] = useState(null);
  const firstRender = useRef(true);

  // Sahifa almashganda: tepaga qaytish va brauzer sarlavhasini yangilash
  useEffect(() => {
    document.title = route === 'home'
      ? `${SITE.name} — ${t("Interaktiv ta'lim markazi")}`
      : `${page.title} — ${SITE.name}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description || page.text || t("Toshkentdagi zamonaviy o'quv markazi: tillar, IT va aniq fanlar, abituriyentlar uchun tayyorlov. Bepul sinov darsiga yoziling!"));
    setOpenCourseId(null); // brauzerning "orqaga" tugmasida ochiq oyna qolib ketmasin
    if (firstRender.current) { firstRender.current = false; return; }
    window.scrollTo({ top: 0, behavior: 'instant' });
    // page manzildan kelib chiqadi — route va param yetarli
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [route, param]);

  /** Ro'yxatdan o'tish sahifasiga o'tish: kurs yoki izohni oldindan to'ldirib */
  const goToForm = useCallback((data) => {
    setPrefill({ ...data, nonce: Date.now() });
    navigate('register');
  }, []);

  const closeCourse = useCallback(() => setOpenCourseId(null), []);
  const enroll = useCallback((courseId) => {
    setOpenCourseId(null);
    goToForm({ courseId });
  }, [goToForm]);

  let content;
  switch (route) {
    case 'about': content = <><About onOpenCourse={setOpenCourseId} /><CtaBand /></>; break;
    case 'courses': content = <Courses key={param} initialFilter={param} onOpenCourse={setOpenCourseId} />; break;
    case 'pricing': content = <Pricing onChoosePlan={(comment) => goToForm({ comment })} />; break;
    case 'teachers': content = item
      ? <><TeacherPage teacher={item} onOpenCourse={setOpenCourseId} onEnroll={enroll} /><CtaBand /></>
      : <><Teachers /><CtaBand /></>; break;
    case 'results': content = <Results onOpenCourse={setOpenCourseId} />; break;
    case 'gallery': content = <Gallery />; break;
    case 'news': content = item ? <NewsArticle item={item} /> : <News />; break;
    case 'faq': content = <><Faq /><TelegramSection /></>; break;
    case 'contact': content = <><Contact /><TelegramSection /></>; break;
    case 'register': content = <RegisterForm prefill={prefill} />; break;
    case 'privacy': content = <LegalPage sections={LEGAL.privacy} />; break;
    case 'terms': content = <LegalPage sections={LEGAL.terms} />; break;
    case 'notfound': content = <CtaBand />; break;
    default:
      content = (
        <>
          <Hero />
          <Features />
          <News preview />
          <Faq />
          <ContactForm />
        </>
      );
  }

  return (
    <>
      <a className="skip-link" href="#main">{t("Asosiy kontentga o'tish")}</a>
      <Preloader />
      <Header activeSection={route} />

      {/* key — sahifa almashganda bo'limlar qaytadan animatsiya bilan chiqadi */}
      <main id="main" className={route === 'home' ? 'page' : 'page page--inner'} key={item ? `${route}/${param}` : route} tabIndex={-1}>
        {route !== 'home' && <PageHeader title={page.title} text={page.text} icon={page.icon} parent={page.parent} />}
        {content}
      </main>

      <Footer onOpenCourse={setOpenCourseId} />
      <CourseModal course={openCourseId ? getCourse(openCourseId) : null} onClose={closeCourse} onEnroll={enroll} />
    </>
  );
}
