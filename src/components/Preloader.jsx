import { useEffect, useState } from 'react';
import { IconSlot } from './Icon';

/** Sahifa yuklanish ekrani — 1 soniyadan oshmaydi (650ms + 350ms o'chish) */
export default function Preloader() {
  const [phase, setPhase] = useState('visible'); // visible → hiding → gone

  useEffect(() => {
    const hide = () => setPhase((p) => (p === 'visible' ? 'hiding' : p));
    const timer = setTimeout(hide, 650);
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide, { once: true });
    return () => { clearTimeout(timer); window.removeEventListener('load', hide); };
  }, []);

  useEffect(() => {
    if (phase !== 'hiding') return;
    const t = setTimeout(() => setPhase('gone'), 400);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === 'gone') return null;
  return (
    <div className={`preloader${phase === 'hiding' ? ' is-hidden' : ''}`} aria-hidden="true">
      <div className="preloader__inner">
        <IconSlot name="graduation" className="preloader__logo" />
        <span className="preloader__bar"><span /></span>
      </div>
    </div>
  );
}
