'use client';
import { useEffect } from 'react';

/**
 * Global scroll-reveal observer. Mounts once at the root,
 * watches all elements with .reveal / .cnum / .horizon / .signer-counter,
 * and toggles .in when they enter the viewport.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const selector =
      '.reveal, .cnum, .horizon, .signer-counter';

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    const scan = () =>
      document.querySelectorAll(selector).forEach((el) => {
        if (!el.classList.contains('in')) observer.observe(el);
      });

    scan();

    // Rescan on DOM mutations (cards expanding etc.)
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
