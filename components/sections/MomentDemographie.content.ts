import type { Locale } from '@/content/locale';

type MomentDemographieContent = {
  title: string;
  sub: string;
  dakarHead: string;
  dakarText: string;
  quote: string;
  quoteName: string;
  quoteRole: string;
  statMedianLabel: string;
  stat2050Num: string;
  stat2050Label: string;
  statUnder25Label: string;
  source: string;
};

export const momentDemographieContent: Record<Locale, MomentDemographieContent> = {
  fr: {
    title: 'Le moment africain',
    sub: 'Le siècle démographique africain rencontre l’année olympique africaine.',
    dakarHead: 'Dakar 2026 · premier événement olympique en Afrique',
    dakarText:
      'Jeux Olympiques de la Jeunesse, du 31 octobre au 13 novembre 2026. Près de 2 700 athlètes, 206 comités nationaux olympiques, 35 sports avec une parité totale. Le mouvement olympique mondial regarde l’Afrique. Et son sommet est désormais africain.',
    quote:
      'Je suis fière de voir le continent africain accueillir ces Jeux. Le Sénégal incarne la détermination, l’hospitalité et l’esprit de jeunesse de toute l’Afrique.',
    quoteName: 'Kirsty Coventry',
    quoteRole: 'Présidente du CIO, première dirigeante africaine de l’olympisme',
    statMedianLabel: 'âge médian du continent',
    stat2050Num: '2,5 Mds',
    stat2050Label: 'd’Africains à l’horizon 2050',
    statUnder25Label: 'moins de 25 ans pour 60 % du continent',
    source:
      'Sources : Nations Unies, World Population Prospects · Comité d’organisation Dakar 2026 · ANOCA (2025)',
  },
  en: {
    title: 'The African moment',
    sub: 'Africa’s demographic century meets Africa’s Olympic year.',
    dakarHead: 'Dakar 2026 · the first Olympic event in Africa',
    dakarText:
      'Youth Olympic Games, from 31 October to 13 November 2026. Nearly 2,700 athletes, 206 national Olympic committees, 35 sports with full gender parity. The global Olympic movement is watching Africa. And its summit is now African.',
    quote:
      'I am proud to see the African continent host these Games. Senegal embodies the determination, the hospitality and the youthful spirit of all of Africa.',
    quoteName: 'Kirsty Coventry',
    quoteRole: 'IOC President, the first African leader of the Olympic movement',
    statMedianLabel: 'median age of the continent',
    stat2050Num: '2.5 bn',
    stat2050Label: 'Africans by 2050',
    statUnder25Label: 'under 25 for 60% of the continent',
    source:
      'Sources: United Nations, World Population Prospects · Dakar 2026 Organising Committee · ANOCA (2025)',
  },
};
