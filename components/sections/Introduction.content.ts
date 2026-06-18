import type { Locale } from '@/content/locale';

type IntroContent = {
  title: string;
  body: string[];
  recoTitle: string;
  recoText: string;
  pullLine: string;
  stats: { num: string; label: string }[];
};

export const introContent: Record<Locale, IntroContent> = {
  fr: {
    title: 'Introduction',
    body: [
      'Le kickboxing est pleinement reconnu par le CIO depuis 2021. Sa base africaine croît plus vite que partout ailleurs.',
      'Mais la confédération continentale reste sous-institutionnalisée : beaucoup de pays africains n’ont pas encore de fédération affiliée, les instances manquent d’outils financiers, et le continent demeure le plus grand gisement de croissance du kickboxing mondial.',
    ],
    recoTitle: 'Recommandations',
    recoText:
      'Confier le mandat 2026-2030 à une direction qui combine légitimité sportive, expertise des systèmes financiers digitaux et méthode de gouvernance auditable : développer les 54 fédérations, digitaliser les licences, rééquilibrer la relation avec WAKO International.',
    pullLine:
      'L’Afrique est le prochain relais de croissance du kickboxing mondial.',
    stats: [
      { num: '135', label: 'Fédérations WAKO dans le monde' },
      { num: '2,5 Mds', label: 'd’Africains à l’horizon 2050' },
    ],
  },
  en: {
    title: 'Introduction',
    body: [
      'Kickboxing has been fully recognised by the IOC since 2021. Its African base is growing faster than anywhere else.',
      'Yet the continental confederation remains under-institutionalised: many African countries still have no affiliated federation, the governing bodies lack financial tools, and the continent remains the largest growth reservoir in world kickboxing.',
    ],
    recoTitle: 'Recommendations',
    recoText:
      'Entrust the 2026-2030 mandate to a leadership that combines sporting legitimacy, expertise in digital financial systems and an auditable governance method: develop the 54 federations, digitise licences, and rebalance the relationship with WAKO International.',
    pullLine: 'Africa is the next growth engine of world kickboxing.',
    stats: [
      { num: '135', label: 'WAKO federations worldwide' },
      { num: '2.5 bn', label: 'Africans by 2050' },
    ],
  },
};
