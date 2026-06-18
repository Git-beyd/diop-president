import type { Locale } from '@/content/locale';

type Block = { h: string; p: string };

type DiagnosticContent = {
  titleLine1: string;
  titleLine2: string;
  sub: string;
  lead: Block;
  pair: Block[];
  mapAlt: string;
};

export const diagnosticContent: Record<Locale, DiagnosticContent> = {
  fr: {
    titleLine1: 'Diagnostique',
    titleLine2: 'WAKO Africa',
    sub: 'L’Afrique : le plus grand gisement du kickboxing mondial.',
    lead: {
      h: 'Le précédent interne',
      p: 'L’Afrique compte déjà autant de membres WAKO que les Amériques. La dynamique de cette dernière décennie prouve que l’affiliation s’accélère quand elle est accompagnée.',
    },
    pair: [
      {
        h: 'Le coût d’entrée',
        p: 'Équiper un club, une fédération, revient à moins de 3 000 euros : tatamis, gants, paos. Aucun sport olympique n’offre un meilleur ratio entre coût d’implantation et potentiel de médailles.',
      },
      {
        h: 'L’objectif de mandat',
        p: 'Porter l’Afrique à 54 fédérations affiliées d’ici 2030 et faire du continent le premier bloc sportif de WAKO.',
      },
    ],
    mapAlt: 'Carte de l’Afrique composée des drapeaux des 54 pays',
  },
  en: {
    titleLine1: 'Diagnosis',
    titleLine2: 'WAKO Africa',
    sub: 'Africa: the largest reservoir of world kickboxing.',
    lead: {
      h: 'The internal precedent',
      p: 'Africa already has as many WAKO members as the Americas. The momentum of the past decade proves that affiliation accelerates when it is supported.',
    },
    pair: [
      {
        h: 'The cost of entry',
        p: 'Equipping a club, a federation, costs less than 3,000 euros: tatamis, gloves, kick pads. No Olympic sport offers a better ratio between setup cost and medal potential.',
      },
      {
        h: 'The mandate objective',
        p: 'Bring Africa to 54 affiliated federations by 2030 and make the continent WAKO’s leading sporting bloc.',
      },
    ],
    mapAlt: 'Map of Africa made up of the flags of the 54 countries',
  },
};
