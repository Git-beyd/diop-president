'use client';
import { useEffect, useState } from 'react';

type PillId = 1 | 2 | 3 | 4 | 5;

const PILLARS: {
  id: PillId;
  title: string;
  icon: string;
  desc: string;
  points: string[];
  metrics: { label: string; value: string }[];
}[] = [
  {
    id: 1,
    title: 'Harmonisation des Fédérations',
    icon: '🤝',
    desc: 'Unifier les règles, calendriers et structures administratives à travers le continent — pour une gouvernance cohérente et équitable.',
    points: [
      'Règlement sportif commun aligné sur WAKO IF',
      'Calendrier continental unique, lisible et anticipé',
      'Comité juridique reconstitué, statuts publiés',
    ],
    metrics: [
      { value: 'T+12 mois', label: 'Harmonisation complète' },
      { value: '54', label: 'Fédérations alignées' },
    ],
  },
  {
    id: 2,
    title: 'Compétitions Africaines',
    icon: '🏆',
    desc: "Créer un circuit continental annuel avec des championnats régionaux qualificatifs — pour offrir à chaque athlète un parcours vers l'excellence.",
    points: [
      'Championnat Africain Senior annuel',
      'Championnat Junior dédié, toutes catégories',
      '4 championnats zonaux qualificatifs',
    ],
    metrics: [
      { value: '4/an', label: 'Championnats de zone' },
      { value: '+50%', label: 'Podiums mondiaux visés' },
    ],
  },
  {
    id: 3,
    title: 'Développement des Jeunes',
    icon: '⭐',
    desc: "Programme de détection et d'encadrement des talents à l'échelle africaine — Team Africa WAKO comme vitrine continentale.",
    points: [
      'Détection scolaire dans les 4 zones africaines',
      'Bourses juniors et accompagnement médical',
      'Camps continentaux de préparation annuels',
    ],
    metrics: [
      { value: '20+', label: 'Bourses/an' },
      { value: '40%', label: "Féminin d'ici 2029" },
    ],
  },
  {
    id: 4,
    title: 'Modernisation Digitale',
    icon: '💻',
    desc: 'Plateforme numérique WAKO Africa — licences, résultats, rankings en temps réel. Offerte à toutes les fédérations, sans frais de licence.',
    points: [
      'Gestion des licences & cotisations',
      'Classement continental en temps réel',
      'Plateforme de formation en ligne',
    ],
    metrics: [
      { value: 'T+12 mois', label: 'Déploiement' },
      { value: '80%', label: 'Fédérations connectées' },
    ],
  },
  {
    id: 5,
    title: 'Visibilité & Partenariats',
    icon: '🌐',
    desc: 'Médias, sponsors et intégration dans l\'agenda continental — faire du kickboxing africain une discipline incontournable.',
    points: [
      "Accord-cadre avec l'Union Africaine / ANOCA",
      'Kickboxing aux Jeux Panafricains 2027',
      'Cercle des États Amis de WAKO Africa',
    ],
    metrics: [
      { value: '2027', label: 'Accord-cadre signé' },
      { value: '2', label: 'Jeux Régionaux ciblés' },
    ],
  },
];

export default function SlideProgramme({ active }: { active: boolean }) {
  const [pill, setPill] = useState<PillId>(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!active || paused) return;
    const interval = setInterval(() => {
      setPill((p) => ((p % 5) + 1) as PillId);
    }, 5000);
    return () => clearInterval(interval);
  }, [active, paused]);

  const handleClick = (id: PillId) => {
    setPill(id);
    setPaused(true);
    setTimeout(() => setPaused(false), 10000);
  };

  return (
    <section className={`slide${active ? ' active' : ''}`} id="s5">
      <div className="bg-pattern" />

      <div className="content">
        <div className="prog-head">
          <div className="eyebrow reveal">Programme — WAKO Africa</div>
          <h2 className="slide-heading reveal d1">
            5 Axes <em>Stratégiques</em>
          </h2>
          <div className="gold-line reveal d2" />
        </div>

        <div className="prog-layout">
          <div className="prog-pillars reveal d3">
            {PILLARS.map((p) => (
              <div
                key={p.id}
                className={`prog-pill${pill === p.id ? ' active' : ''}`}
                onClick={() => handleClick(p.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleClick(p.id);
                }}
              >
                <div className="prog-pill-num">
                  {String(p.id).padStart(2, '0')}
                </div>
                <div className="prog-pill-title">{p.title}</div>
                <div className="prog-pill-icon">{p.icon}</div>
              </div>
            ))}
          </div>

          <div className="prog-detail reveal d4">
            <div className="prog-detail-big-num">
              {String(pill).padStart(2, '0')}
            </div>

            {PILLARS.map((p) => (
              <div
                key={p.id}
                className={`prog-slide${pill === p.id ? ' active' : ''}`}
              >
                <div className="ps-icon">{p.icon}</div>
                <div className="ps-kicker">
                  Axe Stratégique {String(p.id).padStart(2, '0')}
                </div>
                <h3 className="ps-title">{p.title}</h3>
                <p className="ps-desc">{p.desc}</p>
                <div className="ps-points">
                  {p.points.map((pt, i) => (
                    <div key={i} className="ps-point">
                      {pt}
                    </div>
                  ))}
                </div>
                <div className="ps-metrics">
                  {p.metrics.map((m, i) => (
                    <div key={i} className="ps-metric">
                      <strong>{m.value}</strong>
                      {m.label}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="slide-label">05 · Programme</div>
      <div className="slide-num">
        <strong>05</strong> / 08
      </div>
    </section>
  );
}
