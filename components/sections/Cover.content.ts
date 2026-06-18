import type { Locale } from '@/content/locale';

type CoverContent = {
  portraitAlt: string;
  statLabel: string;
};

export const coverContent: Record<Locale, CoverContent> = {
  fr: {
    portraitAlt: 'Yakhya Diop, candidat à la présidence de WAKO Africa',
    statLabel: 'Fédérations africaines qui nous soutiennent',
  },
  en: {
    portraitAlt: 'Yakhya Diop, candidate for the WAKO Africa presidency',
    statLabel: 'African federations backing us',
  },
};
