'use client';
import { useCallback, useEffect, useState } from 'react';
import { NAV } from '@/content/nav';
import { meta } from '@/content/meta';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = useCallback((id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // Flatten the nav (Programme group → its children) for the overlay list.
  const items = NAV.flatMap((l) => (l.children ? l.children : [{ id: l.id, label: l.label }]));

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <a
            href="#cover"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brand-mark" src="/brand/Symbole.svg" alt="" width={30} height={38} />
            <span className="brand-text">
              <b>Yakhya Diop</b>
              <small>Candidat · WAKO Africa</small>
            </span>
          </a>

          <div className="nav-right">
            <a className="btn-primary nav-cta" href={meta.mailto}>
              Soutenir <span className="arrow">→</span>
            </a>
            <button
              type="button"
              className="menu-btn"
              aria-label="Ouvrir le menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <span className="menu-burger" />
              <span className="menu-btn-label">Menu</span>
            </button>
          </div>
        </div>
      </nav>

      <div className={`menu-overlay ${open ? 'open' : ''}`} role="dialog" aria-modal="true" aria-hidden={!open}>
        <span className="menu-totem" aria-hidden="true" />
        <div className="menu-overlay-bar">
          <span className="menu-overlay-brand">Yakhya Diop</span>
          <button type="button" className="menu-close" aria-label="Fermer le menu" onClick={() => setOpen(false)}>
            <span className="menu-x" />
          </button>
        </div>

        <nav className="menu-list" aria-label="Sections du site">
          {items.map((it, i) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              style={{ transitionDelay: open ? `${0.08 + i * 0.04}s` : '0s' }}
              onClick={(e) => {
                e.preventDefault();
                go(it.id);
              }}
            >
              <span className="menu-index">{String(i + 1).padStart(2, '0')}</span>
              {it.label}
            </a>
          ))}
        </nav>

        <div className="menu-overlay-foot">
          <a className="btn-primary btn-lg" href={meta.mailto}>
            Soutenir la candidature <span className="arrow">→</span>
          </a>
          <span>{meta.site} · {meta.social.handle}</span>
        </div>
      </div>
    </>
  );
}
