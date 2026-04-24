'use client';
import { useCallback } from 'react';

export default function Hero() {
  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <div>
          <div className="hero-eyebrow reveal">
            <span className="pulse" />
            Candidature officielle · Mandat 2026-2030
          </div>

          <h1 className="hero-headline reveal d1">
            <strong>Une présidence qui sert.</strong>
            <br />
            <em>Rien d&apos;autre.</em>
          </h1>

          <p className="hero-lede reveal d2">
            <strong>Yakhya Diop</strong>, candidat à la présidence de la
            Confédération Africaine du Kickboxing et du Muay Thaï. Dix
            engagements chiffrés, une charte éthique, une redevabilité publique
            trimestrielle.
          </p>

          <div className="hero-actions reveal d3">
            <button
              type="button"
              className="btn-primary lg"
              onClick={() => scrollTo('engagements')}
            >
              Lire les dix engagements <span className="arrow">→</span>
            </button>
            <button
              type="button"
              className="btn-secondary lg"
              onClick={() => scrollTo('signer')}
            >
              Signer l&apos;appel
            </button>
          </div>

          <div className="hero-meta reveal d4">
            <div className="hero-meta-item">
              <span className="label">Mandat</span>
              <span className="value">2026 — 2030</span>
            </div>
            <div className="hero-meta-item">
              <span className="label">Siège</span>
              <span className="value">WAKO Africa</span>
            </div>
            <div className="hero-meta-item">
              <span className="label">Fédérations</span>
              <span className="value">54 nations</span>
            </div>
            <div className="hero-meta-item">
              <span className="label">Engagements</span>
              <span className="value">10 chiffrés</span>
            </div>
          </div>
        </div>

        <div className="hero-visual reveal d2">
          <div className="hero-visual-frame" />
          <div className="hero-portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/photo-02.JPG"
              alt="Yakhya Diop, candidat à la présidence de WAKO Africa"
            />
            <div className="hero-visual-tag">CANDIDAT · DAKAR · MMXXVI</div>
            <div className="hero-visual-caption">
              <div className="name">Yakhya Diop</div>
              <div className="role">
                Président FSBKMT · Comité Scientifique WAKO Africa — Zone 2
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="hero-scroll-cue"
        onClick={() => scrollTo('methode')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') scrollTo('methode');
        }}
      >
        Défiler
      </div>
    </section>
  );
}
