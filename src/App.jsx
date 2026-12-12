import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE } from './data';
import { navigate, useRoute } from './router';
import { getCourse } from './utils';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero from './components/Hero';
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

const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1920&q=70`;

/* Har bir bo'lim — alohida sahifa: sarlavha, tavsif va banner rasmi */
const PAGES = {
  home: { title: 'Bosh sahifa' },
  courses: { title: 'Kurslar', text: "Tillar, IT, aniq fanlar va abituriyentlar uchun natijaga yo'naltirilgan dasturlar.", image: img('1524178232363-1fb2b075b655') },
  pricing: { title: 'Narxlar', text: "Oylik yoki butun kurs uchun to'lov — o'zingizga qulay tarifni tanlang.", image: img('1434030216411-0b793f4b4173') },
  teachers: { title: 'Ustozlar', text: "Xalqaro sertifikatlarga ega, o'z ishini sevadigan professional jamoa.", image: img('1577896851231-70ef18881754') },
  results: { title: 'Natijalar', text: "O'quvchilarimizning yutuqlari va ota-onalar fikrlari.", image: img('1427504494785-3a9ca7044f45') },
  gallery: { title: 'Galereya', text: 'Darslarimiz, tadbirlarimiz va bitiruvchilarimiz hayotidan lavhalar.', image: img('1509062522246-3755977927d7') },
  news: { title: 'Yangiliklar', text: "Markazimizdagi so'nggi yangiliklar, tadbirlar va e'lonlar.", image: img('1513258496099-48168024aec0') },
  contact: { title: 'Aloqa', text: "Manzil, telefon va xarita — bizga tashrif buyuring yoki yozing.", image: img('1522202176988-66273c2fd55f') },
  register: { title: "Ro'yxatdan o'tish", text: "Formani to'ldiring — administratorimiz tez orada siz bilan bog'lanadi.", image: img('1503676260728-1c00da094a0b') }
};

export default function App() {
  const route = useRoute();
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
  }, [route]);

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
    case 'courses': content = <Courses onOpenCourse={setOpenCourseId} />; break;
    case 'pricing': content = <Pricing onChoosePlan={(comment) => goToForm({ comment })} />; break;
    case 'teachers': content = <Teachers />; break;
    case 'results': content = <Results />; break;
    case 'gallery': content = <Gallery />; break;
    case 'news': content = <News />; break;
    case 'contact': content = <><Contact /><Faq /><TelegramSection /></>; break;
    case 'register': content = <RegisterForm prefill={prefill} />; break;
    default:
      content = (
        <>
          <Hero />
          <Features />
          <Courses preview onOpenCourse={setOpenCourseId} />
          <News preview />
          <CtaBand />
        </>
      );
  }

  return (
    <>
      <a className="skip-link" href="#main">Asosiy kontentga o'tish</a>
      <Preloader />
      <Header activeSection={route} />

      {/* key — sahifa almashganda bo'limlar qaytadan animatsiya bilan chiqadi */}
      <main id="main" className="page" key={route} tabIndex={-1}>
        {route !== 'home' && <PageHeader title={page.title} text={page.text} image={page.image} />}
        {content}
      </main>

      <Footer onOpenCourse={setOpenCourseId} />
      <FloatingButtons />
      <CourseModal course={openCourseId ? getCourse(openCourseId) : null} onClose={closeCourse} onEnroll={enroll} />
    </>
  );
}
