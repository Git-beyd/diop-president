'use client';
import { useEffect, useRef } from 'react';

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    let cx = 0, cy = 0, rx = 0, ry = 0;

    const onMove = (e: MouseEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      cursor.style.left = `${cx}px`;
      cursor.style.top = `${cy}px`;
    };

    let raf = 0;
    const loop = () => {
      rx += (cx - rx) * 0.18;
      ry += (cy - ry) * 0.18;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    const interactiveSelectors = [
      'button',
      'a',
      '.prog-pill',
      '.pillar-chip',
      '.nav-dot',
      '.medal-badge',
      '.stat-card',
      '.profile-tab',
      '.tnode',
    ].join(', ');

    const enter = () => {
      cursor.classList.add('hover');
      ring.classList.add('hover');
    };
    const leave = () => {
      cursor.classList.remove('hover');
      ring.classList.remove('hover');
    };

    const attach = () => {
      document.querySelectorAll(interactiveSelectors).forEach((el) => {
        const ds = (el as HTMLElement).dataset;
        if (ds.chover) return;
        ds.chover = '1';
        el.addEventListener('mouseenter', enter);
        el.addEventListener('mouseleave', leave);
      });
    };

    attach();
    const mo = new MutationObserver(attach);
    mo.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('mousemove', onMove);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('mousemove', onMove);
      mo.disconnect();
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={cursorRef} aria-hidden />
      <div className="cursor-ring" ref={ringRef} aria-hidden />
    </>
  );
}
