'use client';

export default function SlideVision({ active }: { active: boolean }) {
  return (
    <section className={`slide${active ? ' active' : ''}`} id="s3">
      <div className="bg-geo" />

      <div className="vision-kinetic" aria-hidden>
        <div className="vision-kinetic-row" style={{ top: '10%' }}>
          UNITÉ · EXCELLENCE · UNITÉ · EXCELLENCE · UNITÉ · EXCELLENCE ·
        </div>
        <div className="vision-kinetic-row row-2">
          AFRICA · KICKBOXING · AFRICA · KICKBOXING · AFRICA ·
        </div>
      </div>

      <div className="africa-wrap" aria-hidden>
        <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
          <path d="M180 20 L220 25 L270 40 L300 70 L320 110 L330 150 L340 200 L350 240 L340 280 L310 330 L280 370 L260 410 L240 450 L220 480 L200 490 L180 480 L160 450 L140 410 L120 380 L90 340 L60 300 L40 260 L30 220 L30 180 L40 150 L60 120 L80 90 L100 65 L130 45 L160 30 Z" />
          <path d="M100 65 L80 55 L60 50 L50 60 L60 80 L80 90" />
          <path d="M270 40 L290 30 L310 40 L310 60 L300 70" />
          <circle cx="200" cy="240" r="4" fill="#D4AF37" />
        </svg>
      </div>

      <div className="content">
        <div className="eyebrow reveal">Vision 2026 — 2030</div>
        <div className="vision-quote reveal d1">
          Faire du kickboxing africain une force{' '}
          <strong>unifiée, compétitive et reconnue</strong> sur la scène mondiale — en commençant par l'Afrique."
        </div>
        <div className="gold-line reveal d2" />
        <p className="vision-sub reveal d3">
          L'Afrique regorge de talents bruts et de fédérations engagées. Ce qu'il
          nous manque, c'est une gouvernance forte, une organisation harmonisée
          et des ressources mobilisées pour nos athlètes.
        </p>
        <div className="vision-pillars reveal d4">
          <div className="pillar-chip">Unité Continentale</div>
          <div className="pillar-chip">Excellence Sportive</div>
          <div className="pillar-chip">Développement Jeunes</div>
          <div className="pillar-chip">Gouvernance Moderne</div>
          <div className="pillar-chip">Visibilité Mondiale</div>
        </div>
      </div>

      <div className="slide-label">03 · Vision</div>
      <div className="slide-num">
        <strong>03</strong> / 08
      </div>
    </section>
  );
}
