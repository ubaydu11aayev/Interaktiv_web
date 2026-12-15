import { COURSES } from '../content';
import { t } from '../i18n';
import { SectionHead } from './common';
import { CourseCard } from './Courses';
import { Icon, SocialLinks } from './Icon';

/** Bitta ustozning sahifasi: #/teachers/t1 */
export default function TeacherPage({ teacher, onOpenCourse, onEnroll }) {
  const courses = COURSES.filter((c) => c.teacherId === teacher.id);
  return (
    <>
      <section className="section section--panel">
        <div className="container profile">
          <img className="profile__img" src={teacher.image} alt={teacher.name} width="600" height="600" />
          <div>
            <p className="profile__bio">{teacher.bio}</p>
            <dl className="profile__facts">
              <div><dt>{t('Tajriba')}</dt><dd>{t('{n} yil', { n: teacher.experience })}</dd></div>
              <div><dt>{t('Kurslar')}</dt><dd>{courses.length}</dd></div>
            </dl>
            <h2 className="profile__h">{t('Malaka va sertifikatlar')}</h2>
            <ul className="tags">{teacher.certificates.map((c) => <li key={c} className="tag">{c}</li>)}</ul>
            <div className="profile__actions">
              <button type="button" className="btn btn--accent btn--lg" onClick={() => onEnroll(courses[0]?.id)}>
                {t('Darsga yozilish')} <Icon name="arrowRight" />
              </button>
              <div className="profile__socials"><SocialLinks socials={teacher.socials} owner={teacher.name} /></div>
            </div>
          </div>
        </div>
      </section>

      {courses.length > 0 && (
        <section className="section section--panel" aria-labelledby="teacherCourses">
          <div className="container">
            <SectionHead id="teacherCourses" title={t('Ustoz olib boradigan kurslar')} />
            <div className="courses-grid">
              {courses.map((c, i) => <CourseCard key={c.id} course={c} index={i} onOpen={onOpenCourse} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
