/* Qayta ishlatiladigan React hook'lar */
import { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, storage } from '../utils';

/* ---------- Scroll pozitsiyasi (rAF bilan cheklangan) ---------- */
export function useScrollY() {
  const [y, setY] = useState(() => (typeof window !== 'undefined' ? window.scrollY : 0));
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { setY(window.scrollY); ticking = false; });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return y;
}

/* ---------- Tungi / kunduzgi rejim (localStorage'da saqlanadi) ---------- */
const THEME_KEY = 'ba-theme';

export function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0B2147' : '#0E3A7E');
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      storage.set(THEME_KEY, next);
      return next;
    });
  }, []);

  return [theme, toggle];
}

/* ---------- Ekranda ko'rinayotgan bo'lim (menyu uchun) ---------- */
export function useActiveSection(defaultId = 'home') {
  const [active, setActive] = useState(defaultId);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.dataset.nav); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('[data-nav]').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return active;
}

/* ---------- Element ko'rinish maydoniga kirganini aniqlash (bir marta) ---------- */
export function useInViewOnce(options = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (!('IntersectionObserver' in window)) { setInView(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); observer.disconnect(); }
    }, options);
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);
  return [ref, inView];
}

/* ---------- Sanab chiquvchi raqam ---------- */
export function useCountUp(target, start, duration = 1800) {
  const [value, setValue] = useState(prefersReducedMotion ? target : 0);
  useEffect(() => {
    if (!start || prefersReducedMotion) return;
    let raf;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      setValue(target * (1 - Math.pow(1 - p, 3))); // easeOutCubic
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
}

/* ---------- Sensorli ekranda chapga/o'ngga surish ---------- */
export function useSwipe(onLeft, onRight, threshold = 50) {
  const start = useRef({ x: 0, y: 0 });
  return {
    onTouchStart: (e) => { start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; },
    onTouchEnd: (e) => {
      const dx = e.changedTouches[0].clientX - start.current.x;
      const dy = e.changedTouches[0].clientY - start.current.y;
      if (Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? onLeft : onRight)();
    }
  };
}

/* ---------- Modal oyna xatti-harakati ----------
   Ochilish/yopilish animatsiyasi, Esc, fokusni ichkarida ushlab turish,
   sahifa scroll'ini bloklash va yopilganda fokusni qaytarish. */
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, iframe, [tabindex]:not([tabindex="-1"])';

export function useDialog(isOpen, onClose, onKey) {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(isOpen);
  const [visible, setVisible] = useState(false);
  const handlers = useRef({ onClose, onKey });
  useEffect(() => { handlers.current = { onClose, onKey }; });

  // Animatsiya bosqichlari: mount → visible (is-open) → yopilganda 300ms dan keyin unmount
  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      let r2;
      const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setVisible(true)); });
      return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
    }
    setVisible(false);
    const t = setTimeout(() => setMounted(false), 300);
    return () => clearTimeout(t);
  }, [isOpen]);

  // Klaviatura, fokus va scroll bloklash
  useEffect(() => {
    if (!isOpen) return;
    const returnTo = document.activeElement;
    document.body.classList.add('no-scroll');

    const onKeyDown = (e) => {
      if (e.key === 'Escape') { handlers.current.onClose(); return; }
      if (e.key === 'Tab' && ref.current) {
        const items = [...ref.current.querySelectorAll(FOCUSABLE)].filter((n) => n.offsetParent !== null);
        if (items.length) {
          const first = items[0];
          const last = items[items.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
      handlers.current.onKey?.(e);
    };
    document.addEventListener('keydown', onKeyDown);
    const t = setTimeout(() => ref.current?.querySelector(FOCUSABLE)?.focus(), 60);

    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKeyDown);
      if (!document.body.classList.contains('menu-open')) document.body.classList.remove('no-scroll');
      returnTo?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  return { ref, mounted, visible };
}
