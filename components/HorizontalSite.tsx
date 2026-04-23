'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Loader from './Loader';
import Cursor from './Cursor';
import TopBar from './TopBar';
import BottomNav from './BottomNav';
import ScrollHint from './ScrollHint';
import SlideCover from './slides/SlideCover';
import SlideProfile from './slides/SlideProfile';
import SlideVision from './slides/SlideVision';
import SlideBilan from './slides/SlideBilan';
import SlideProgramme from './slides/SlideProgramme';
import SlideLeader from './slides/SlideLeader';
import SlidePlan from './slides/SlidePlan';
import SlideCTA from './slides/SlideCTA';

const TOTAL = 8;
const MOBILE_BREAKPOINT = 820;

export default function HorizontalSite() {
  const [current, setCurrent] = useState(0);
  const [lang, setLang] = useState<'FR' | 'EN'>('FR');
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  const isAnimatingRef = useRef(false);
  const wheelLockRef = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Detect mobile after mount (avoid hydration mismatch)
  useEffect(() => {
    setMounted(true);
    const check = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const goTo = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= TOTAL) return;
      if (isMobile) {
        const el = document.getElementById(`s${idx + 1}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setCurrent(idx);
        return;
      }
      if (isAnimatingRef.current) return;
      isAnimatingRef.current = true;
      setCurrent(idx);
      setTimeout(() => {
        isAnimatingRef.current = false;
      }, 900);
    },
    [isMobile]
  );

  // Wheel — desktop only, translate vertical wheel → slide nav
  useEffect(() => {
    if (!mounted || isMobile) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (wheelLockRef.current !== null) return;
      const delta = e.deltaY || e.deltaX;
      if (Math.abs(delta) < 10) return;
      wheelLockRef.current = window.setTimeout(() => {
        wheelLockRef.current = null;
      }, 950);
      setCurrent((c) => {
        const next = delta > 0 ? c + 1 : c - 1;
        if (next < 0 || next >= TOTAL) return c;
        isAnimatingRef.current = true;
        setTimeout(() => {
          isAnimatingRef.current = false;
        }, 900);
        return next;
      });
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [mounted, isMobile]);

  // Keyboard — all modes
  useEffect(() => {
    if (!mounted) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      )
        return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        goTo(current + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goTo(current - 1);
      } else if (e.key === 'Home') {
        goTo(0);
      } else if (e.key === 'End') {
        goTo(TOTAL - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mounted, current, goTo]);

  // Touch — desktop only (mobile uses native scroll)
  useEffect(() => {
    if (!mounted || isMobile) return;
    let tx = 0,
      ty = 0;
    const onStart = (e: TouchEvent) => {
      tx = e.touches[0].clientX;
      ty = e.touches[0].clientY;
    };
    const onEnd = (e: TouchEvent) => {
      const dx = tx - e.changedTouches[0].clientX;
      const dy = ty - e.changedTouches[0].clientY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
        goTo(dx > 0 ? current + 1 : current - 1);
      }
    };
    document.addEventListener('touchstart', onStart, { passive: true });
    document.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      document.removeEventListener('touchstart', onStart);
      document.removeEventListener('touchend', onEnd);
    };
  }, [mounted, isMobile, current, goTo]);

  // Mobile : sync current with scroll position via IntersectionObserver
  useEffect(() => {
    if (!mounted || !isMobile) return;
    const slides = Array.from(document.querySelectorAll('.slide'));
    let last = current;
    const io = new IntersectionObserver(
      (entries) => {
        // find the entry with highest intersectionRatio among intersecting
        let best: IntersectionObserverEntry | null = null;
        entries.forEach((e) => {
          if (e.isIntersecting && (!best || e.intersectionRatio > best.intersectionRatio)) {
            best = e;
          }
        });
        if (best) {
          const idx = slides.indexOf((best as IntersectionObserverEntry).target);
          if (idx !== -1 && idx !== last) {
            last = idx;
            setCurrent(idx);
          }
        }
      },
      { threshold: [0.35, 0.55, 0.75] }
    );
    slides.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [mounted, isMobile, current]);

  const translateStyle = !mounted || isMobile
    ? undefined
    : { transform: `translateX(-${current * 100}vw)` };

  return (
    <>
      <Loader />
      <Cursor />

      <div className="scroll-rail">
        <div
          className="scroll-rail-fill"
          style={{ width: `${((current + 1) / TOTAL) * 100}%` }}
        />
      </div>

      <TopBar lang={lang} setLang={setLang} />

      <div className="track" ref={trackRef} style={translateStyle}>
        <SlideCover active={current === 0} goTo={goTo} />
        <SlideProfile active={current === 1} />
        <SlideVision active={current === 2} />
        <SlideBilan active={current === 3} />
        <SlideProgramme active={current === 4} />
        <SlideLeader active={current === 5} />
        <SlidePlan active={current === 6} />
        <SlideCTA active={current === 7} />
      </div>

      <BottomNav current={current} total={TOTAL} goTo={goTo} />
      {!isMobile && <ScrollHint hidden={current > 0} />}
    </>
  );
}
