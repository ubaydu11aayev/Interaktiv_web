import { useCallback, useState } from 'react';
import { useActiveSection } from './hooks';
import { getCourse, scrollToId } from './utils';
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
import { Contact, FloatingButtons, Footer, TelegramSection } from './components/ContactSections';

export default function App() {
  const activeSection = useActiveSection('home');
  const [openCourseId, setOpenCourseId] = useState(null);
  const [prefill, setPrefill] = useState(null);

  /** Formaga o'tish: kurs yoki izohni oldindan to'ldirib */
  const goToForm = useCallback((data) => {
    setPrefill({ ...data, nonce: Date.now() });
    scrollToId('register');
  }, []);

  const closeCourse = useCallback(() => setOpenCourseId(null), []);
  const enroll = useCallback((courseId) => {
    setOpenCourseId(null);
    goToForm({ courseId });
  }, [goToForm]);

  return (
    <>
      <a className="skip-link" href="#main">Asosiy kontentga o'tish</a>
      <Preloader />
      <Header activeSection={activeSection} />

      <main id="main">
        <Hero />
        <Features />
        <Courses onOpenCourse={setOpenCourseId} />
        <Pricing onChoosePlan={(comment) => goToForm({ comment })} />
        <Teachers />
        <Results />
        <Gallery />
        <News />
        <Faq />
        <RegisterForm prefill={prefill} />
        <TelegramSection />
        <Contact />
      </main>

      <Footer onOpenCourse={setOpenCourseId} />
      <FloatingButtons />
      <CourseModal course={openCourseId ? getCourse(openCourseId) : null} onClose={closeCourse} onEnroll={enroll} />
    </>
  );
}
