import { useState } from 'react';
import { COURSES, COURSE_CATEGORIES } from '../data';
import { formatNumber, getCategoryLabel, LEVEL_CLASS } from '../utils';
import { Filters, Reveal, SectionHead } from './common';
import { Icon } from './Icon';

function CourseCard({ course, index, onOpen }) {
  return (
    <Reveal as="article" className="course-card" delay={(index % 3) * 0.1}>
      <div className="course-card__media">
        <img src={course.image} alt={course.alt} loading="lazy" width="800" height="500" />
        <span className={`badge level--${LEVEL_CLASS[course.level] || 'middle'}`}>{course.level}</span>
      </div>
      <div className="course-card__body">
        <span className="course-card__cat">{getCategoryLabel(course.category)}</span>
        <h3 className="course-card__title">{course.title}</h3>
        <p className="course-card__text">{course.description}</p>
        <ul className="course-card__meta">
          <li><Icon name="clock" /> {course.duration}</li>
          <li><Icon name="calendar" /> Haftada {course.lessonsPerWeek} dars</li>
        </ul>
        <div className="course-card__footer">
          <div className="price">
            <span className="price__value">{formatNumber(course.price)}</span>
            <span className="price__unit">so'm / oy</span>
          </div>
          <button type="button" className="btn btn--outline btn--sm" aria-haspopup="dialog" onClick={() => onOpen(course.id)}>
            Batafsil<span className="visually-hidden">: {course.title}</span>
          </button>
        </div>
      </div>
    </Reveal>
  );
}

/** preview — bosh sahifa uchun: filtrsiz 3 ta kurs va "Barcha kurslar" tugmasi */
export default function Courses({ onOpenCourse, preview = false, initialFilter = '' }) {
  const [filter, setFilter] = useState(() => (COURSE_CATEGORIES.some((c) => c.id === initialFilter) ? initialFilter : 'all'));
  const visible = preview
    ? COURSES.slice(0, 3)
    : COURSES.filter((c) => filter === 'all' || c.category === filter);

  return (
    <section className="section section--panel" id="courses" data-nav="courses" aria-labelledby="coursesTitle">
      <div className="container">
        <SectionHead
          id="coursesTitle"
          title={preview ? 'Mashhur kurslar' : 'Bizning kurslar'}
          subtitle="O'zingizga mos yo'nalishni tanlang va bugunoq o'qishni boshlang."
        />
        {!preview && (
          <>
            <Filters categories={COURSE_CATEGORIES} active={filter} onChange={setFilter} label="Kurslarni saralash" />
            <p className="visually-hidden" aria-live="polite">{visible.length} ta kurs ko'rsatilmoqda</p>
          </>
        )}

        <div className="courses-grid">
          {visible.map((course, i) => (
            // filtr o'zgarganda key ham o'zgaradi → kartalar animatsiya bilan qayta paydo bo'ladi
            <CourseCard key={`${filter}-${course.id}`} course={course} index={i} onOpen={onOpenCourse} />
          ))}
        </div>
        {preview && (
          <div className="section-more">
            <a className="btn btn--primary" href="#/courses">Barcha kurslar ({COURSES.length} ta) <Icon name="arrowRight" /></a>
          </div>
        )}
      </div>
    </section>
  );
}
