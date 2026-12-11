import { useCallback, useEffect, useRef, useState } from 'react';
import { TEACHERS } from '../data';
import { prefersReducedMotion } from '../utils';
import { Reveal, SectionHead } from './common';
import { Icon, IconSlot, SocialLinks } from './Icon';

function TeacherCard({ t, index }) {
  return (
    <Reveal as="article" className="teacher-card" delay={(index % 4) * 0.1}>
      <div className="teacher-card__media">
        <img src={t.image} alt={`${t.name} — ${t.subject} ustozi`} loading="lazy" width="600" height="600" />
        <div className="teacher-card__socials"><SocialLinks socials={t.socials} owner={t.name} /></div>
      </div>
      <div className="teacher-card__body">
        <h3 className="teacher-card__name">{t.name}</h3>
        <p className="teacher-card__subject">{t.subject}</p>
        <span className="teacher-card__exp"><Icon name="award" /> {t.experience} yillik tajriba</span>
        <ul className="tags">{t.certificates.map((c) => <li key={c} className="tag">{c}</li>)}</ul>
        <p className="teacher-card__bio">{t.bio}</p>
      </div>
    </Reveal>
  );
}

/** Ustozlar: mobilda gorizontal slider (swipe — native scroll-snap), desktopda grid */
export default function Teachers() {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    const card = el.querySelector('.teacher-card');
    const gap = parseFloat(getComputedStyle(el).columnGap) || 20;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); scrollByCard(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); scrollByCard(-1); }
  };

  return (
    <section className="section section--alt" id="teachers" data-nav="teachers" aria-labelledby="teachersTitle">
      <div className="container">
        <SectionHead
          id="teachersTitle"
          eyebrow="Jamoamiz"
          title={<>Bizning <span className="text-brand">ustozlar</span></>}
          subtitle="Xalqaro sertifikatlarga ega, o'z ishini sevadigan professional mutaxassislar."
        />
        <div className="teachers-slider">
          <div
            className="teachers-track"
            ref={trackRef}
            tabIndex={0}
            aria-label="Ustozlar ro'yxati, gorizontal aylantiring"
            onScroll={updateEdges}
            onKeyDown={onKeyDown}
          >
            {TEACHERS.map((t, i) => <TeacherCard key={t.id} t={t} index={i} />)}
          </div>
          <div className="slider-nav teachers-nav">
            <button type="button" className="slider-btn" aria-label="Oldingi ustozlar" disabled={edges.start} onClick={() => scrollByCard(-1)}>
              <IconSlot name="chevronLeft" />
            </button>
            <button type="button" className="slider-btn" aria-label="Keyingi ustozlar" disabled={edges.end} onClick={() => scrollByCard(1)}>
              <IconSlot name="chevronRight" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
