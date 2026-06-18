'use client';
import { useCallback, useEffect, useState } from 'react';
import { meta } from '@/content/meta';
import { ui } from '@/content/ui';
import { useLocale } from '@/components/LanguageProvider';
import { useSupportModal } from '@/components/SupportModal';
import LanguageSwitcher from '@/components/LanguageSwitcher';

// Flattened menu: { id = scroll target, key = ui.nav label key }.
const MENU: { id: string; key: string }[] = [
  { id: 'introduction', key: 'introduction' },
  { id: 'candidat', key: 'candidat' },
  { id: 'contexte', key: 'contexte' },
  { id: 'moment-demographie', key: 'moment-demographie' },
  { id: 'diagnostic', key: 'diagnostic' },
  { id: 'tendances', key: 'tendances' },
  { id: 'programme-piliers', key: 'programme-piliers-child' },
  { id: 'programme-chantiers', key: 'programme-chantiers' },
  { id: 'programme-doctrine', key: 'programme-doctrine' },
  { id: 'programme-modele', key: 'programme-modele' },
  { id: 'feuille-de-route', key: 'feuille-de-route' },
  { id: 'echeance', key: 'echeance' },
  { id: 'recommandations', key: 'recommandations' },
];

export default function Nav() {
  const { locale } = useLocale();
  const t = ui[locale];
  const { openModal } = useSupportModal();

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
              <small>{t.brandRole}</small>
            </span>
          </a>

          <div className="nav-right">
            <LanguageSwitcher tone="light" />
            <button type="button" className="btn-primary nav-cta" onClick={openModal}>
              {t.support} <span className="arrow">→</span>
            </button>
            <button
              type="button"
              className="menu-btn"
              aria-label={t.openMenu}
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <span className="menu-burger" />
              <span className="menu-btn-label">{t.menu}</span>
            </button>
          </div>
        </div>
      </nav>

      <div className={`menu-overlay ${open ? 'open' : ''}`} role="dialog" aria-modal="true" aria-hidden={!open}>
        <span className="menu-totem" aria-hidden="true" />
        <div className="menu-overlay-bar">
          <span className="menu-overlay-brand">Yakhya Diop</span>
          <div className="menu-overlay-bar-right">
            <LanguageSwitcher tone="dark" />
            <button type="button" className="menu-close" aria-label={t.closeMenu} onClick={() => setOpen(false)}>
              <span className="menu-x" />
            </button>
          </div>
        </div>

        <nav className="menu-list" aria-label={t.siteSections}>
          {MENU.map((it, i) => (
            <a
              key={it.key}
              href={`#${it.id}`}
              style={{ transitionDelay: open ? `${0.08 + i * 0.04}s` : '0s' }}
              onClick={(e) => {
                e.preventDefault();
                go(it.id);
              }}
            >
              <span className="menu-index">{String(i + 1).padStart(2, '0')}</span>
              {t.nav[it.key]}
            </a>
          ))}
        </nav>

        <div className="menu-overlay-foot">
          <button
            type="button"
            className="btn-primary btn-lg"
            onClick={() => {
              setOpen(false);
              openModal();
            }}
          >
            {t.supportCandidacy} <span className="arrow">→</span>
          </button>
          <span>{meta.site} · {meta.social.handle}</span>
        </div>
      </div>
    </>
  );
}
