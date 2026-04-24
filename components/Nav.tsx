'use client';
import { useCallback, useEffect, useState } from 'react';

const LINKS = [
  { id: 'methode', label: 'Méthode' },
  { id: 'candidat', label: 'Candidat' },
  { id: 'contexte', label: 'Contexte' },
  { id: 'engagements', label: 'Les 10 Engagements' },
  { id: 'charte', label: 'Charte' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<'FR' | 'EN'>('FR');
  const [activeId, setActiveId] = useState<string>('top');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a
          href="#top"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="brand-mark">YD</span>
          <span className="brand-text">
            Yakhya Diop
            <small>Candidat · WAKO Africa</small>
          </span>
        </a>

        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={activeId === l.id ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(l.id);
                }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <div className="lang-tog">
            <button
              type="button"
              className={lang === 'FR' ? 'active' : ''}
              onClick={() => setLang('FR')}
              aria-label="Français"
            >
              FR
            </button>
            <button
              type="button"
              className={lang === 'EN' ? 'active' : ''}
              onClick={() => setLang('EN')}
              aria-label="English"
            >
              EN
            </button>
          </div>
          <a
            href="#signer"
            className="btn-primary"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('signer');
            }}
          >
            Signer l&apos;appel <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
