const RULES = [
  {
    num: 'i.',
    title: 'La mesurabilité',
    desc: 'Chaque engagement est assorti d\'un indicateur chiffré et vérifiable.',
  },
  {
    num: 'ii.',
    title: 'L\'échéance publique',
    desc: 'Chaque engagement porte une date. Le résultat sera publié à l\'échéance.',
  },
  {
    num: 'iii.',
    title: 'La redevabilité trimestrielle',
    desc: 'Un point d\'avancement sur les dix engagements publié tous les trois mois.',
  },
  {
    num: 'iv.',
    title: 'L\'inclusion de tous',
    desc: 'Un programme conçu pour toutes les fédérations — sans distinction de zone, de langue ou de taille.',
  },
];

const HORIZONS = [
  {
    label: 'Horizon · court terme',
    title: 'Les 100 premiers jours',
    desc: 'Actes institutionnels fondateurs qui engagent immédiatement la crédibilité du mandat.',
  },
  {
    label: 'Horizon · moyen terme',
    title: 'Les 18 premiers mois',
    desc: 'Déploiement des chantiers structurants et premiers résultats mesurables.',
  },
  {
    label: 'Horizon · long terme',
    title: 'Le mandat complet — 4 ans',
    desc: 'Consolidation, généralisation et transmission préparée au mandat suivant.',
  },
];

export default function Methode() {
  return (
    <section className="section alt" id="methode">
      <div className="section-inner">
        <div className="section-head">
          <div className="section-kicker reveal">La méthode</div>
          <h2 className="section-title reveal d1">
            Quatre règles d&apos;airain, <em>trois horizons temporels.</em>
          </h2>
          <p className="section-lede reveal d2">
            Un mandat de quatre années ne permet pas de tout faire. Il permet
            en revanche d&apos;accomplir dix réformes structurantes si elles
            sont séquencées, budgétées et pilotées avec discipline.
          </p>
        </div>

        <div className="methode">
          <div className="rules-grid">
            {RULES.map((r, i) => (
              <div key={r.num} className={`rule reveal${i > 0 ? ` d${i}` : ''}`}>
                <div className="rule-num">{r.num}</div>
                <div className="rule-title">{r.title}</div>
                <div className="rule-desc">{r.desc}</div>
              </div>
            ))}
          </div>

          <div className="horizons">
            {HORIZONS.map((h, i) => (
              <div
                key={h.title}
                className={`horizon reveal${i > 0 ? ` d${i}` : ''}`}
              >
                <div className="label">{h.label}</div>
                <div className="h-title">{h.title}</div>
                <div className="h-desc">{h.desc}</div>
                <span className="horizon-bar" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
