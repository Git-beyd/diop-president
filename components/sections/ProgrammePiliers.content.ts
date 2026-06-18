import type { Locale } from '@/content/locale';

type Pillar = { roman: string; title: string; text: string };

type ProgrammePiliersContent = {
  title: string;
  lede: string;
  quote: string;
  pillars: Pillar[];
};

export const programmePiliersContent: Record<Locale, ProgrammePiliersContent> = {
  fr: {
    title: 'Programme 2026-2030',
    lede: 'Vision 2030 : trois piliers, une promesse.',
    quote: 'Une présidence qui sert. Rien d’autre.',
    pillars: [
      {
        roman: 'I',
        title: 'Souveraineté institutionnelle',
        text: 'Compte bancaire, auditeur indépendant, comptes publiés, comités statutaires actifs. Une confédération qui inspire confiance aux États et aux sponsors.',
      },
      {
        roman: 'II',
        title: 'Développement des 54',
        text: 'Chaque fédération équipée, formée et digitalisée selon son palier : Fondations, Croissance, Excellence. Aucun pays laissé au bord du tatami.',
      },
      {
        roman: 'III',
        title: 'Performance continentale',
        text: 'Team WAKO Africa, quotas doublés auprès de WAKO International, podiums mondiaux en hausse de 50 %, jeunesse et femmes au centre.',
      },
    ],
  },
  en: {
    title: 'Programme 2026-2030',
    lede: 'Vision 2030: three pillars, one promise.',
    quote: 'A presidency that serves. Nothing else.',
    pillars: [
      {
        roman: 'I',
        title: 'Institutional sovereignty',
        text: 'A bank account, an independent auditor, published accounts, active statutory committees. A confederation that inspires the confidence of states and sponsors.',
      },
      {
        roman: 'II',
        title: 'Developing the 54',
        text: 'Every federation equipped, trained and digitised according to its tier: Foundations, Growth, Excellence. No country left at the edge of the tatami.',
      },
      {
        roman: 'III',
        title: 'Continental performance',
        text: 'Team WAKO Africa, quotas doubled with WAKO International, world podiums up by 50%, with youth and women at the centre.',
      },
    ],
  },
};
