import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE } from './data';
import { navigate, useRoute } from './router';
import { getCourse } from './utils';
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
import Faq from './components/Faq';
import RegisterForm from './components/RegisterForm';
import { CtaBand, PageHeader } from './components/PageHeader';
import { Contact, FloatingButtons, Footer, TelegramSection } from './components/ContactSections';

/* Har bir bo'lim — alohida sahifa: sarlavha, tavsif va banner ikonkasi */
const PAGES = {
  home: { title: 'Bosh sahifa' },
  about: { title: 'Markaz haqida', icon: 'school', text: "Zamonaviy usullar, tajribali ustozlar va natijaga yo'naltirilgan ta'lim." },
  courses: { title: 'Kurslar', icon: 'book', text: "Tillar, IT, aniq fanlar va abituriyentlar uchun natijaga yo'naltirilgan dasturlar." },
  pricing: { title: 'Narxlar', icon: 'tag', text: "Oylik yoki butun kurs uchun to'lov — o'zingizga qulay tarifni tanlang." },
  teachers: { title: 'Ustozlar', icon: 'users', text: "Malakali va tajribali ustozlar jamoamiz bilan tanishing." },
  results: { title: 'Natijalar', icon: 'award', text: "O'quvchilarimizning yutuqlari va fikrlari." },
  gallery: { title: 'Galereya', icon: 'image', text: 'Darslarimiz, tadbirlarimiz va bitiruvchilarimiz hayotidan lavhalar.' },
  news: { title: 'Yangiliklar', icon: 'news', text: "Markazimizdagi so'nggi yangiliklar, tadbirlar va e'lonlar." },
  faq: { title: 'Savol-javob', icon: 'help', text: "Eng ko'p beriladigan savollarga qisqa va aniq javoblar." },
  contact: { title: 'Aloqa', icon: 'phone', text: 'Har qanday savol yoki taklif uchun biz bilan bog\'laning.' },
  register: { title: "Ro'yxatdan o'tish", icon: 'edit', text: "Formani to'ldiring — administratorimiz tez orada siz bilan bog'lanadi." }
};

export default function App() {
  const { id: route, param } = useRoute();
  const [openCourseId, setOpenCourseId] = useState(null);
  const [prefill, setPrefill] = useState(null);
  const firstRender = useRef(true);

  // Sahifa almashganda: tepaga qaytish va brauzer sarlavhasini yangilash
  useEffect(() => {
    const page = PAGES[route];
    document.title = route === 'home'
      ? `${SITE.name} — Interaktiv ta'lim markazi`
      : `${page.title} — ${SITE.name}`;
    if (firstRender.current) { firstRender.current = false; return; }
    window.scrollTo({ top: 0, behavior: 'instant' });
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

  const page = PAGES[route];
  let content;
  switch (route) {
    case 'about': content = <><About /><CtaBand /></>; break;
    case 'courses': content = <Courses key={param} initialFilter={param} onOpenCourse={setOpenCourseId} />; break;
    case 'pricing': content = <Pricing onChoosePlan={(comment) => goToForm({ comment })} />; break;
    case 'teachers': content = <Teachers />; break;
    case 'results': content = <Results />; break;
    case 'gallery': content = <Gallery />; break;
    case 'news': content = <News />; break;
    case 'faq': content = <><Faq /><TelegramSection /></>; break;
    case 'contact': content = <><Contact /><TelegramSection /></>; break;
    case 'register': content = <RegisterForm prefill={prefill} />; break;
    default:
      content = (
        <>
          <Hero />
          <Features />
          <Courses preview onOpenCourse={setOpenCourseId} />
          <News preview />
          <Faq />
          <RegisterForm withMap />
        </>
      );
  }

  return (
    <>
      <a className="skip-link" href="#main">Asosiy kontentga o'tish</a>
      <Preloader />
      <Header activeSection={route} />

      {/* key — sahifa almashganda bo'limlar qaytadan animatsiya bilan chiqadi */}
      <main id="main" className={route === 'home' ? 'page' : 'page page--inner'} key={route} tabIndex={-1}>
        {route !== 'home' && <PageHeader title={page.title} text={page.text} icon={page.icon} />}
        {content}
      </main>

      <Footer onOpenCourse={setOpenCourseId} />
      <FloatingButtons />
      <CourseModal course={openCourseId ? getCourse(openCourseId) : null} onClose={closeCourse} onEnroll={enroll} />
    </>
  );
}
