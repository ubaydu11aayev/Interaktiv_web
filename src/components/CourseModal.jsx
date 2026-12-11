import { useState } from 'react';
import { useDialog } from '../hooks';
import { cx, formatNumber, getTeacher, LEVEL_CLASS } from '../utils';
import { Icon, IconSlot } from './Icon';

/** "Batafsil" bosilganda ochiladigan kurs oynasi */
export default function CourseModal({ course, onClose, onEnroll }) {
  const { ref, mounted, visible } = useDialog(Boolean(course), onClose);
  // Yopilish animatsiyasi davomida oxirgi kurs ko'rinib tursin
  const [c, setShown] = useState(course);
  if (course && course !== c) setShown(course);

  if (!mounted || !c) return null;
  const teacher = getTeacher(c.teacherId);
  const levelClass = LEVEL_CLASS[c.level] || 'middle';

  return (
    <div className={cx('modal', visible && 'is-open')} role="dialog" aria-modal="true" aria-labelledby="modalTitle" ref={ref}>
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__dialog">
        <button type="button" className="modal__close icon-btn" onClick={onClose} aria-label="Oynani yopish">
          <IconSlot name="x" />
        </button>
        <div className="modal__hero">
          <img src={c.image} alt={c.alt} />
          <div className="modal__hero-text">
            <span className={`badge level--${levelClass}`}>{c.level}</span>
            <h2 id="modalTitle">{c.title}</h2>
          </div>
        </div>

        <div className="modal__body">
          <p className="modal__desc">{c.description}</p>

          <div className="modal__facts">
            <div className="modal__fact"><small>Davomiylik</small><strong>{c.duration}</strong></div>
            <div className="modal__fact"><small>Haftada</small><strong>{c.lessonsPerWeek} dars</strong></div>
            <div className="modal__fact"><small>Daraja</small><strong>{c.level}</strong></div>
            <div className="modal__fact"><small>Narx</small><strong>{formatNumber(c.price)} so'm/oy</strong></div>
          </div>

          <div className="modal__section">
            <h3><Icon name="book" /> To'liq dastur</h3>
            <ol className="modal__program">{c.program.map((p) => <li key={p}>{p}</li>)}</ol>
          </div>

          <div className="modal__section">
            <h3><Icon name="calendar" /> Dars jadvali</h3>
            <ul className="modal__schedule">
              {c.schedule.map((s) => <li key={s}><Icon name="clock" /> {s}</li>)}
            </ul>
          </div>

          {teacher && (
            <div className="modal__section">
              <h3><Icon name="user" /> Ustoz</h3>
              <div className="modal__teacher">
                <img src={teacher.image} alt={teacher.name} loading="lazy" />
                <div>
                  <strong>{teacher.name}</strong>
                  <small>{teacher.experience} yillik tajriba · {teacher.certificates.join(', ')}</small>
                </div>
              </div>
            </div>
          )}

          <div className="modal__actions">
            <button type="button" className="btn btn--accent btn--lg" onClick={() => onEnroll(c.id)}>
              Kursga yozilish <Icon name="arrowRight" />
            </button>
            <button type="button" className="btn btn--outline btn--lg" onClick={onClose}>Yopish</button>
          </div>
        </div>
      </div>
    </div>
  );
}
