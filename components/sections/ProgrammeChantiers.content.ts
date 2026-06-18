import type { Locale } from '@/content/locale';

type Chantier = { n: string; title: string; desc: string };

type ProgrammeChantiersContent = {
  title: string;
  lede: string;
  panelTitle: string;
  panelText: string;
  chantiers: Chantier[];
};

export const programmeChantiersContent: Record<Locale, ProgrammeChantiersContent> = {
  fr: {
    title: 'Programme 2026-2030',
    lede: 'Dix chantiers, dix indicateurs publics.',
    panelTitle: 'Méthode de redevabilité :',
    panelText:
      'Publication trimestrielle de l’avancement des dix chantiers. Chaque indicateur est tenu, ou son retard est expliqué publiquement.',
    chantiers: [
      { n: '01', title: 'Souveraineté financière', desc: 'Compte actif à J+90 · audit public dès 2026.' },
      { n: '02', title: 'Déverrouillage de l’Article 32', desc: '100 % des fédérations facturées à J+60.' },
      { n: '03', title: 'Bouclier digital des fédérations', desc: '30 fédérations équipées à 18 mois.' },
      { n: '04', title: 'Équité avec WAKO International', desc: 'Quota d’athlètes doublé d’ici 2027.' },
      { n: '05', title: 'Structuration des quatre zones', desc: '4 présidents de zone élus à 12 mois.' },
      { n: '06', title: 'Team WAKO Africa', desc: 'Premier camp continental en fin 2026.' },
      { n: '07', title: 'Gouvernance transparente', desc: 'Décisions publiées sous 15 jours.' },
      { n: '08', title: 'Diplomatie continentale', desc: 'Accord-cadre UA ou ACNOA d’ici 2027.' },
      { n: '09', title: 'Plateforme digitale panafricaine', desc: '80 % des fédérations connectées à 24 mois.' },
      { n: '10', title: 'Jeunesse et femmes', desc: '40 % de pratiquantes en 2029.' },
    ],
  },
  en: {
    title: 'Programme 2026-2030',
    lede: 'Ten priorities, ten public indicators.',
    panelTitle: 'Accountability method:',
    panelText:
      'Quarterly publication of progress on the ten priorities. Each indicator is met, or its delay is explained publicly.',
    chantiers: [
      { n: '01', title: 'Financial sovereignty', desc: 'Active account at D+90 · public audit from 2026.' },
      { n: '02', title: 'Unlocking Article 32', desc: '100% of federations invoiced at D+60.' },
      { n: '03', title: 'Digital shield for federations', desc: '30 federations equipped within 18 months.' },
      { n: '04', title: 'Parity with WAKO International', desc: 'Athlete quota doubled by 2027.' },
      { n: '05', title: 'Structuring the four zones', desc: '4 zone presidents elected within 12 months.' },
      { n: '06', title: 'Team WAKO Africa', desc: 'First continental camp by end of 2026.' },
      { n: '07', title: 'Transparent governance', desc: 'Decisions published within 15 days.' },
      { n: '08', title: 'Continental diplomacy', desc: 'Framework agreement with the AU or ANOCA by 2027.' },
      { n: '09', title: 'Pan-African digital platform', desc: '80% of federations connected within 24 months.' },
      { n: '10', title: 'Youth and women', desc: '40% female participants by 2029.' },
    ],
  },
};
