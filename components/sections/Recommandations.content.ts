import type { Locale } from '@/content/locale';

type Reco = { n: string; title: string; desc: string };

type RecommandationsContent = {
  title: string;
  lede: string;
  recos: Reco[];
};

export const recommandationsContent: Record<Locale, RecommandationsContent> = {
  fr: {
    title: 'Recommandations',
    lede: 'Cinq recommandations étayées par les données.',
    recos: [
      {
        n: '01',
        title: 'Restaurer l’éligibilité démocratique',
        desc: 'Facturation générale et résolution transitoire : toute fédération qui paie à réception redevient éligible.',
      },
      {
        n: '02',
        title: 'Digitaliser la base de suivi des athlètes',
        desc: 'Licences dans les 54 pays.',
      },
      {
        n: '03',
        title: 'Investir avant d’encaisser',
        desc: 'Kits clubs et formation offerts au palier Fondations. Fondement : précédents IJF (judo) et World Taekwondo, validés par les résultats olympiques africains.',
      },
      {
        n: '04',
        title: 'Rééquilibrer la relation avec WAKO International',
        desc: 'Doublement du quota d’athlètes par catégorie.',
      },
      {
        n: '05',
        title: 'Capitaliser sur l’année olympique africaine',
        desc: 'Adosser la confédération à la dynamique Dakar 2026 et à la première présidence africaine du CIO. Fondement : CIO, ANOCA 2025.',
      },
    ],
  },
  en: {
    title: 'Recommendations',
    lede: 'Five recommendations backed by the data.',
    recos: [
      {
        n: '01',
        title: 'Restore democratic eligibility',
        desc: 'General invoicing and a transitional resolution: any federation that pays on receipt becomes eligible again.',
      },
      {
        n: '02',
        title: 'Digitise the athlete tracking database',
        desc: 'Licences across all 54 countries.',
      },
      {
        n: '03',
        title: 'Invest before collecting',
        desc: 'Club kits and training offered at the Foundations tier. Basis: IJF (judo) and World Taekwondo precedents, validated by African Olympic results.',
      },
      {
        n: '04',
        title: 'Rebalance the relationship with WAKO International',
        desc: 'Doubling the athlete quota per category.',
      },
      {
        n: '05',
        title: 'Capitalise on the African Olympic year',
        desc: 'Anchor the confederation to the Dakar 2026 momentum and to the first African IOC presidency. Basis: IOC, ANOCA 2025.',
      },
    ],
  },
};
