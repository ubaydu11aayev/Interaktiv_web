import { useState } from 'react';
import { COURSES, COURSE_CATEGORIES } from '../content';
import { t } from '../i18n';
import { formatNumber, getCategoryLabel, LEVEL_CLASS } from '../utils';
import { Filters, Reveal, SectionHead } from './common';
import { Icon } from './Icon';

/** Kartaning istalgan joyi bosilsa — kurs oynasi ochiladi */
export function CourseCard({ course, index, onOpen }) {
  return (
    <Reveal as="article" className="course-card" delay={(index % 3) * 0.1}>
      <div className="course-card__media">
        <img src={course.image} alt={course.alt} loading="lazy" width="800" height="500" />
        <span className={`badge level--${LEVEL_CLASS[course.level] || 'middle'}`}>{course.level}</span>
      </div>
      <div className="course-card__body">
        <span className="course-card__cat">{getCategoryLabel(course.category)}</span>
        <h3 className="course-card__title"><button type="button" className="card-link" aria-haspopup="dialog" onClick={() => onOpen(course.id)}>{course.title}</button></h3>
        <p className="course-card__text">{course.description}</p>
        <ul className="course-card__meta">
          <li><Icon name="clock" /> {course.duration}</li>
          <li><Icon name="calendar" /> {t('Haftada {n} dars', { n: course.lessonsPerWeek })}</li>
        </ul>
        <div className="course-card__footer">
          <div className="price">
            <span className="price__value">{formatNumber(course.price)}</span>
            <span className="price__unit">{t("so'm / oy")}</span>
          </div>
          <span className="btn btn--outline btn--sm" aria-hidden="true">{t('Batafsil')}</span>
        </div>
      </div>
    </Reveal>
  );
}

export default function Courses({ onOpenCourse, initialFilter = '' }) {
  const [filter, setFilter] = useState(() => (COURSE_CATEGORIES.some((c) => c.id === initialFilter) ? initialFilter : 'all'));
  const visible = COURSES.filter((c) => filter === 'all' || c.category === filter);

  return (
    <section className="section section--panel" id="courses" data-nav="courses" aria-labelledby="coursesTitle">
      <div className="container">
        <SectionHead
          id="coursesTitle"
          title={t('Bizning kurslar')}
          subtitle={t("O'zingizga mos yo'nalishni tanlang va bugunoq o'qishni boshlang.")}
        />
        <Filters categories={COURSE_CATEGORIES} active={filter} onChange={setFilter} label={t('Kurslarni saralash')} />
        <p className="visually-hidden" aria-live="polite">{t("{n} ta kurs ko'rsatilmoqda", { n: visible.length })}</p>

        <div className="courses-grid">
          {visible.map((course, i) => (
            // filtr o'zgarganda key ham o'zgaradi → kartalar animatsiya bilan qayta paydo bo'ladi
            <CourseCard key={`${filter}-${course.id}`} course={course} index={i} onOpen={onOpenCourse} />
          ))}
        </div>
      </div>
    </section>
  );
}
