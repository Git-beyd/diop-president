'use client';
import { useEffect, useState } from 'react';

type NodeId = 1 | 2 | 3 | 4;

const NODES: {
  id: NodeId;
  phase: string;
  j: string;
  label: string;
  icon: string;
  title: string;
  desc: string;
  tag: string;
  kpis: { value: string; label: string }[];
}[] = [
  {
    id: 1,
    phase: 'Phase 01',
    j: 'J+0',
    label: 'Audit & Cartographie',
    icon: '📋',
    title: 'Audit & Cartographie',
    desc: "État des lieux exhaustif des 54 fédérations nationales — ressources, structures, besoins prioritaires. Diagnostic sans complaisance pour bâtir un plan de mandat lucide et partagé.",
    tag: '◆ J+0 · Critique',
    kpis: [
      { value: '54', label: 'Fédérations visitées' },
      { value: 'T+30j', label: 'Rapport public' },
      { value: '4', label: 'Zones couvertes' },
    ],
  },
  {
    id: 2,
    phase: 'Phase 02',
    j: 'J+30',
    label: 'Calendrier Continental',
    icon: '🗓️',
    title: 'Calendrier Continental 2027',
    desc: "Planification d'un calendrier unifié — championnats continentaux, tournois qualificatifs, Jeux Africains. Fin du flou des dates, début de la visibilité pour les athlètes et les médias.",
    tag: '◆ J+30 · Haute priorité',
    kpis: [
      { value: '1', label: 'Calendrier unifié' },
      { value: '4', label: 'Championnats zonaux' },
      { value: '2027', label: 'Premier cycle complet' },
    ],
  },
  {
    id: 3,
    phase: 'Phase 03',
    j: 'J+60',
    label: 'Ressources & Partenaires',
    icon: '💰',
    title: 'Mobilisation des Ressources',
    desc: 'Fonds de développement WAKO Africa — partenariats publics-privés, sponsors continentaux. Sortie de la dépendance aux cotisations individuelles, vers une autonomie financière pérenne.',
    tag: '◆ J+60 · Structurant',
    kpis: [
      { value: 'T+90j', label: 'Compte bancaire actif' },
      { value: '3+', label: 'Partenariats cadres' },
      { value: '100%', label: 'Transparence financière' },
    ],
  },
  {
    id: 4,
    phase: 'Phase 04',
    j: 'J+100',
    label: 'Formation & Standards',
    icon: '🎓',
    title: 'Programme de Formation',
    desc: "Certification d'arbitres, entraîneurs et dirigeants — standards WAKO IF appliqués en Afrique. Professionnalisation du continent par la compétence, pas par le privilège.",
    tag: '◆ J+100 · Pérenne',
    kpis: [
      { value: '100+', label: 'Arbitres formés' },
      { value: '54', label: 'Pays bénéficiaires' },
      { value: 'T+100j', label: 'Premier cycle lancé' },
    ],
  },
];

export default function SlidePlan({ active }: { active: boolean }) {
  const [node, setNode] = useState<NodeId>(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!active || paused) return;
    const interval = setInterval(() => {
      setNode((n) => ((n % 4) + 1) as NodeId);
    }, 5000);
    return () => clearInterval(interval);
  }, [active, paused]);

  const handleClick = (id: NodeId) => {
    setNode(id);
    setPaused(true);
    setTimeout(() => setPaused(false), 10000);
  };

  return (
    <section className={`slide${active ? ' active' : ''}`} id="s7">
      <div className="bg-decor" />

      <div className="content">
        <div className="plan-head">
          <div>
            <div className="eyebrow reveal">Plan d'Action</div>
            <h2 className="slide-heading reveal d1">
              100 Premiers
              <br />
              <em>Jours</em>
            </h2>
            <div className="gold-line reveal d2" />
          </div>
          <div className="plan-meta reveal d2">
            <strong>T+0 → T+100</strong>
            Jalons clés du mandat
          </div>
        </div>

        <div className="timeline reveal d3">
          <div className="timeline-rail">
            <div className="timeline-rail-fill" />
          </div>

          <div className="timeline-nodes">
            {NODES.map((n) => (
              <div
                key={n.id}
                className={`tnode${node === n.id ? ' active' : ''}`}
                onClick={() => handleClick(n.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleClick(n.id);
                }}
              >
                <div className="tnode-top">{n.phase}</div>
                <div className="tnode-dot" />
                <div className="tnode-j">{n.j}</div>
                <div className="tnode-label">{n.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="plan-detail">
          {NODES.map((n) => (
            <div
              key={n.id}
              className={`plan-slide${node === n.id ? ' active' : ''}`}
            >
              <div className="plan-slide-grid">
                <div className="plan-slide-icon">{n.icon}</div>
                <div className="plan-slide-body">
                  <h4>{n.title}</h4>
                  <p>{n.desc}</p>
                  <div className="plan-slide-kpis">
                    {n.kpis.map((k, i) => (
                      <div key={i}>
                        <strong>{k.value}</strong>
                        {k.label}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="plan-slide-tag">{n.tag}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="slide-label">07 · 100 Jours</div>
      <div className="slide-num">
        <strong>07</strong> / 08
      </div>
    </section>
  );
}
