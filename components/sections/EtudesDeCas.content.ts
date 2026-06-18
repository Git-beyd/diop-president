import type { Locale } from '@/content/locale';

type CaseItem = {
  title: string;
  sub: string;
  body: string;
  result: string;
};

type EtudesDeCasContent = {
  title: string;
  sub: string;
  ruleTitle: string;
  ruleBody: string;
  resultLabel: string;
  cases: CaseItem[];
};

export const etudesDeCasContent: Record<Locale, EtudesDeCasContent> = {
  fr: {
    title: 'Études de cas',
    sub: 'Trois modèles prouvent que la méthode fonctionne.',
    ruleTitle: 'La règle d’or commune :',
    ruleBody:
      'Les fédérations qui prospèrent investissent dans leurs membres avant de leur demander des ressources.',
    resultLabel: 'Résultat :',
    cases: [
      {
        title: 'Judo',
        sub: 'Fédération Internationale (IJF)',
        body: 'Programmes de développement massifs sur le continent : tatamis et équipements offerts, formation d’entraîneurs, prise en charge des déplacements vers les grands rendez-vous.',
        result:
          'Des fédérations africaines structurées, des médailles olympiques africaines et un circuit mondial qui fait étape en Afrique.',
      },
      {
        title: 'Taekwondo',
        sub: 'World Taekwondo',
        body: 'Académies de formation, soutien aux fédérations émergentes, quotas olympiques accessibles. Un investissement patient dans la base africaine.',
        result:
          'L’or olympique de Cheick Cissé (Côte d’Ivoire, Rio 2016), premier titre olympique ivoirien, et des podiums africains réguliers.',
      },
      {
        title: 'Basketball',
        sub: 'NBA Africa / BAL',
        body: 'La NBA a créé la Basketball Africa League : ligue professionnelle continentale, diffusion mondiale, sponsors premium, gouvernance dédiée.',
        result:
          'La preuve que les propriétés sportives africaines attirent les capitaux mondiaux quand elles sont gouvernées sérieusement.',
      },
    ],
  },
  en: {
    title: 'Case studies',
    sub: 'Three models prove the method works.',
    ruleTitle: 'The common golden rule:',
    ruleBody:
      'The federations that thrive invest in their members before asking them for resources.',
    resultLabel: 'Result:',
    cases: [
      {
        title: 'Judo',
        sub: 'International Federation (IJF)',
        body: 'Massive development programmes across the continent: tatamis and equipment donated, coach training, and travel covered for major events.',
        result:
          'Structured African federations, African Olympic medals, and a world circuit that makes a stop in Africa.',
      },
      {
        title: 'Taekwondo',
        sub: 'World Taekwondo',
        body: 'Training academies, support for emerging federations, accessible Olympic quotas. A patient investment in the African base.',
        result:
          'Cheick Cissé’s Olympic gold (Côte d’Ivoire, Rio 2016), the first Ivorian Olympic title, and regular African podiums.',
      },
      {
        title: 'Basketball',
        sub: 'NBA Africa / BAL',
        body: 'The NBA created the Basketball Africa League: a continental professional league, worldwide broadcasting, premium sponsors, and dedicated governance.',
        result:
          'Proof that African sporting properties attract global capital when they are governed seriously.',
      },
    ],
  },
};
