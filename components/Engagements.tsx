'use client';
import { useState } from 'react';

type Engagement = {
  num: string;
  echeance: string;
  title: string;
  lede: string;
  actions: string[];
  indicator: string;
};

const ENGAGEMENTS: Engagement[] = [
  {
    num: '01',
    echeance: '100 premiers jours',
    title: 'Rétablir la souveraineté financière de WAKO Africa',
    lede: "Ouverture d'un compte bancaire au nom de la confédération, nomination d'un auditeur indépendant, publication des états financiers en ligne.",
    actions: [
      'Ouverture d\'un compte bancaire WAKO Africa dans une place financière africaine stable, dans les 90 jours suivant l\'élection.',
      'Nomination d\'un cabinet d\'audit indépendant, sélectionné par appel d\'offres, dans les 120 jours.',
      'Mise en conformité comptable aux normes IFRS simplifiées.',
      'Publication trimestrielle des flux financiers et annuelle des comptes certifiés.',
      'Remboursement échelonné de la dette personnelle contractée par le Président sortant envers la confédération.',
    ],
    indicator:
      'Compte actif à J+90 · Audit 2026 · 100% états financiers en ligne',
  },
  {
    num: '02',
    echeance: '60 jours · 1ʳᵉ AG',
    title: "Résoudre le verrou d'éligibilité électorale (Art. 32)",
    lede: "Émission d'une facturation compréhensive à toutes les fédérations, résolution transitoire juridiquement sécurisée votée en AG.",
    actions: [
      'Émission officielle par WAKO Africa des factures de cotisation à tous les membres.',
      'Proposition d\'une résolution transitoire à la première Assemblée Générale.',
      'Encadrement juridique par le Comité Juridique reconstitué.',
      'Publication d\'un rapport de conformité électorale avant chaque AG.',
      'Étude à moyen terme d\'un amendement des Statuts pour un barème de cotisation progressif.',
    ],
    indicator: 'Résolution transitoire votée · 100% fédérations facturées',
  },
  {
    num: '03',
    echeance: 'Actif J+1 · 18 mois',
    title: 'Offrir un bouclier digital à toutes les fédérations',
    lede: 'Soutien digital gratuit et sans conditionnalité politique : site, logo, identité graphique, kit de communication en FR/EN/AR/PT.',
    actions: [
      'Maintien du dispositif personnel de soutien digital gratuit et sans conditionnalité.',
      'Pérennisation à travers un Bureau d\'Appui Digital rattaché à la présidence.',
      'Catalogue de modèles de sites et d\'identités visuelles livrables sous 30 jours en FR/EN/AR/PT.',
      'Formation de relais-correspondants numériques dans chaque zone.',
      'Ligne d\'assistance technique continentale permanente.',
    ],
    indicator:
      '30 fédérations équipées à J+18 mois · 100% demandes sous 60 jours',
  },
  {
    num: '04',
    echeance: 'J+180 · 24 mois',
    title: "Renégocier l'équité avec WAKO International",
    lede: "Doubler le quota d'athlètes africains par catégorie, négocier une enveloppe annuelle de développement dédiée à l'Afrique.",
    actions: [
      'Ouverture d\'un cycle de négociation formel avec WAKO IF dans les 180 premiers jours.',
      'Doublement du quota d\'athlètes africains par catégorie d\'ici 2027.',
      'Négociation d\'une enveloppe annuelle de développement dédiée à l\'Afrique.',
      'Présence obligatoire de WAKO Africa dans toute démarche impliquant des compétitions en Afrique.',
      'Représentation systématique des Zones africaines dans les instances techniques mondiales.',
    ],
    indicator:
      "Quota ×2 d'ici 2027 · Enveloppe WAKO IF dédiée à l'Afrique négociée",
  },
  {
    num: '05',
    echeance: '12 premiers mois',
    title: 'Structurer les quatre Zones comme leviers de développement',
    lede: "Présidents de Zone démocratiquement élus, budgets dédiés, championnats zonaux annuels, formation continentale d'arbitres.",
    actions: [
      'Convocation d\'Assemblées Générales de Zone dans les 6 premiers mois.',
      'Élection démocratique des Présidents de Zone, intégration au Conseil d\'Administration.',
      'Allocation d\'un budget de fonctionnement à chaque Zone.',
      'Organisation d\'au moins un Championnat de Zone par an.',
      'Programme annuel de formation d\'arbitres, entraîneurs et officiels dans chaque Zone.',
    ],
    indicator:
      '4 Présidents de Zone élus à J+12 mois · 4 championnats zonaux par an',
  },
  {
    num: '06',
    echeance: 'Lancement 2026',
    title: 'Lancer le programme continental d\'élite « Team Africa WAKO »',
    lede: 'Détection, encadrement et financement des athlètes africains de haut niveau. Camps continentaux, bourses annuelles, préparation ciblée.',
    actions: [
      'Création du statut « Athlète Team Africa WAKO » avec charte d\'engagements mutuels.',
      'Premier camp continental de préparation en 2026.',
      'Bourses annuelles aux athlètes sélectionnés par la Commission Athlètes.',
      'Accompagnement médical, préparation mentale, coaching technique.',
      'Objectif de podiums africains en hausse de 50% aux compétitions mondiales sur le mandat.',
    ],
    indicator: 'Premier camp continental en 2026 · Au moins 20 bourses/an',
  },
  {
    num: '07',
    echeance: '6 premiers mois',
    title: 'Instituer une gouvernance transparente et redevable',
    lede: 'Activation des comités statutaires, création des commissions Éthique / Femmes / Jeunesse / Partenariats, publication des minutes du Conseil.',
    actions: [
      'Activation pleine et entière des Comités statutaires dans les 6 premiers mois.',
      'Création des Commissions Éthique, Femmes, Jeunesse et Partenariats.',
      'Publication des minutes du Conseil sous 15 jours sur le site officiel.',
      'Conférence annuelle de reddition de comptes en amont de l\'Assemblée Générale.',
      'Ouverture d\'un portail membres en ligne donnant accès à tous les documents statutaires.',
    ],
    indicator:
      'Tous comités fonctionnels à J+6 mois · Minutes publiées J+15 jours',
  },
  {
    num: '08',
    echeance: "D'ici 2027",
    title: 'Consolider la diplomatie sportive africaine',
    lede: "Relations structurées avec l'Union Africaine, l'ANOCA, l'ACNOA. Accord-cadre continental et inscription aux Jeux Régionaux africains.",
    actions: [
      'Ouverture d\'un cycle de rencontres avec l\'Union Africaine, l\'ANOCA et l\'ACNOA dans les 12 premiers mois.',
      'Signature d\'un accord-cadre avec l\'une de ces institutions d\'ici 2027.',
      'Inscription du kickboxing au programme d\'au moins deux Jeux Régionaux sur le mandat.',
      'Création d\'un Cercle des États Amis de WAKO Africa rassemblant les ministères partenaires.',
      'Plaidoyer pour le kickboxing aux Jeux Panafricains.',
    ],
    indicator:
      'Accord-cadre UA ou ANOCA signé · Kickboxing inscrit à 2 Jeux Régionaux',
  },
  {
    num: '09',
    echeance: 'Déploiement J+12',
    title: 'Déployer une plateforme digitale panafricaine',
    lede: 'Licences, compétitions, résultats, classements, formations, paiements — offerte à toutes les fédérations sans frais de licence.',
    actions: [
      'Cahier des charges technique validé dans les 6 premiers mois.',
      'Développement et déploiement d\'une première version opérationnelle dans les 12 mois.',
      'Modules successifs : licences, compétitions, résultats, formations, paiements.',
      'Formation de relais techniques dans chaque Zone.',
      'Objectif : 80% des fédérations africaines connectées à J+24 mois.',
    ],
    indicator:
      'Plateforme déployée à J+12 mois · 80% fédérations connectées à J+24',
  },
  {
    num: '10',
    echeance: 'Fonds en 2026',
    title: 'Investir dans la jeunesse et les femmes',
    lede: 'Fonds Continental Jeunesse & Femmes, détection scolaire par zone, bourses juniors, Championnat Africain Junior annuel.',
    actions: [
      'Création du Fonds Continental Jeunesse & Femmes opérationnel en 2026.',
      'Programmes de détection scolaire dans chaque Zone à partir de 2027.',
      'Bourses juniors annuelles aux talents émergents.',
      'Formation dédiée d\'entraîneurs féminins dans chaque Zone.',
      'Création d\'un Championnat Africain Junior annuel, distinct des Championnats seniors.',
    ],
    indicator:
      'Fonds opérationnel 2026 · 40% pratiquantes féminines en 2029 · Junior +100%',
  },
];

export default function Engagements() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIdx((cur) => (cur === i ? null : i));
  };

  return (
    <section className="section" id="engagements">
      <div className="section-inner">
        <div className="section-head">
          <div className="section-kicker reveal">Le programme</div>
          <h2 className="section-title reveal d1">
            Les dix engagements <em>pour le changement.</em>
          </h2>
          <p className="section-lede reveal d2">
            Dix réformes structurantes, chacune assortie d&apos;un indicateur
            chiffré et d&apos;une échéance publique. Cliquez sur une carte
            pour déplier le détail des actions.
          </p>
        </div>

        <div className="engagements-grid">
          {ENGAGEMENTS.map((eng, i) => {
            const open = openIdx === i;
            return (
              <button
                key={eng.num}
                type="button"
                className={`eng reveal${i > 0 ? (i % 2 === 1 ? ' d1' : '') : ''}${open ? ' open' : ''}`}
                onClick={() => toggle(i)}
                aria-expanded={open}
              >
                <div className="eng-head">
                  <div className="eng-num">{eng.num}</div>
                  <div className="eng-echeance">{eng.echeance}</div>
                </div>
                <h3 className="eng-title">{eng.title}</h3>
                <p className="eng-lede">{eng.lede}</p>

                <div className="eng-actions" aria-hidden={!open}>
                  <div className="eng-actions-inner">
                    {eng.actions.map((a, idx) => (
                      <div key={idx} className="eng-action">
                        {a}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="eng-kpi">
                  <div className="eng-kpi-group">
                    <strong>Indicateur</strong>
                    {eng.indicator}
                  </div>
                  <div className="eng-toggle">
                    {open ? 'Replier' : 'Voir le détail'}{' '}
                    <span className="tog-arrow">▾</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
