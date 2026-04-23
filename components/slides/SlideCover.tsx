"use client";
import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
});

export default function SlideCover({
  active,
  goTo,
}: {
  active: boolean;
  goTo: (i: number) => void;
}) {
  return (
    <section className={`slide${active ? " active" : ""}`} id="s1">
      <HeroScene />
      <div className="bg-overlay" />

      <div className="content">
        <div>
          <div className="flag-bar reveal">
            <div className="flag-seg g long" />
            <div className="flag-seg y" />
            <div className="flag-seg r" />
          </div>

          <div className="eyebrow reveal d1">Candidat à la Présidence</div>

          <h1 className="cover-name reveal d2">
            <span>DIOP</span>
          </h1>

          <p className="cover-role reveal d3">
            <strong>Président</strong> — Fédération Sénégalaise
            <br />
            de Kickboxing &amp; Muay Thaï
          </p>

          <div className="gold-line reveal d3" />

          <p className="cover-tagline reveal d4">
            Pour une Afrique du Kickboxing
            <br />
            unie &amp; conquérante
          </p>

          <div className="cover-ctas reveal d5">
            <button className="btn-hero" onClick={() => goTo(4)} type="button">
              Voir le programme <span className="arrow">→</span>
            </button>
            <button
              className="btn-hero alt"
              onClick={() => goTo(7)}
              type="button"
            >
              Soutenir la candidature
            </button>
          </div>
        </div>

        <div className="hero-portrait-wrap reveal d2">
          <svg className="hero-circ-text" viewBox="0 0 400 400">
            <defs>
              <path
                id="circPath1"
                d="M 200,200 m -185,0 a 185,185 0 1,1 370,0 a 185,185 0 1,1 -370,0"
              />
            </defs>
            <text
              fill="#D4AF37"
              fontFamily="Bebas Neue"
              fontSize="16"
              letterSpacing="10"
              opacity="0.75"
            >
              <textPath href="#circPath1">
                KICKBOXING · MUAY THAÏ · AFRIQUE · 2026 · KICKBOXING · MUAY THAÏ
                · AFRIQUE · 2026 ·
              </textPath>
            </text>
          </svg>
          <div className="hero-portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/photo-01.JPG" alt="Yakhya DIOP" />
          </div>
          <div className="hero-portrait-caption">◆ Candidat · Dakar 2026</div>
        </div>
      </div>

      <div className="side-ticker">
        <div className="ticker-track">
          <span>
            <strong>MANDAT 2026 — 2030</strong>
          </span>
          <span className="dot" />
          <span>Candidature officielle</span>
          <span className="dot" />
          <span>
            <strong>54 NATIONS AFRICAINES</strong>
          </span>
          <span className="dot" />
          <span>Kickboxing · Muay Thaï · K1</span>
          <span className="dot" />
          <span>
            <strong>UNITÉ · EXCELLENCE · GOUVERNANCE</strong>
          </span>
          <span className="dot" />
          <span>Dakar · Sénégal</span>
          <span className="dot" />
          <span>
            <strong>MANDAT 2026 — 2030</strong>
          </span>
          <span className="dot" />
          <span>Candidature officielle</span>
          <span className="dot" />
          <span>
            <strong>54 NATIONS AFRICAINES</strong>
          </span>
          <span className="dot" />
          <span>Kickboxing · Muay Thaï · K1</span>
          <span className="dot" />
        </div>
      </div>

      <div className="slide-label">01 · Accueil</div>
      <div className="slide-num">
        <strong>01</strong> / 08
      </div>
    </section>
  );
}
