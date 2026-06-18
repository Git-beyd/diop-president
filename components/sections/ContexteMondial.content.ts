import type { Locale } from '@/content/locale';

type ContexteMondialContent = {
  title: string;
  subLine1: string;
  subLine2: string | null;
  chartTitle: string;
  chartSource: string;
};

export const contexteMondialContent: Record<Locale, ContexteMondialContent> = {
  fr: {
    title: 'Contexte mondial',
    subLine1: 'WAKO: World Association of Kickboxing Organizations',
    subLine2: '(Association Mondiale des Organisations de Kickboxing)',
    chartTitle: 'Répartitions des 135 fédérations nationales de WAKO (2025)',
    chartSource: 'Sources : wako.sport · CIO, 138e Session (Tokyo, 2021) · IWGA · OCA',
  },
  en: {
    title: 'Global context',
    subLine1: 'WAKO: World Association of Kickboxing Organizations',
    subLine2: null,
    chartTitle: 'Breakdown of WAKO’s 135 national federations (2025)',
    chartSource: 'Sources: wako.sport · IOC, 138th Session (Tokyo, 2021) · IWGA · OCA',
  },
};
