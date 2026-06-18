import type { Locale } from '@/content/locale';

type TendancesContent = {
  title: string;
  sub: string;
  participationsTitle: string;
  federationsTitle: string;
  railTitle: string;
  railBody: string;
};

export const tendancesContent: Record<Locale, TendancesContent> = {
  fr: {
    title: 'Tendance & prévisions',
    sub: 'Trajectoires 2026-2030 : le scénario de mandat.',
    participationsTitle: 'Participations aux championnats d’Afrique',
    federationsTitle: 'Fédérations africaines affiliées à WAKO',
    railTitle: 'Hypothèses de projection :',
    railBody:
      'Déploiement du kit fédération (palier Fondations), licences digitales, quatre championnats de zone par an, programme diaspora. Objectif terminal : 54 fédérations actives et plus de 1 500 athlètes en compétition continentale en 2028.',
  },
  en: {
    title: 'Trend & forecasts',
    sub: '2026-2030 trajectories: the mandate scenario.',
    participationsTitle: 'Participation in the African championships',
    federationsTitle: 'African federations affiliated to WAKO',
    railTitle: 'Projection assumptions:',
    railBody:
      'Rollout of the federation kit (Foundations tier), digital licences, four zonal championships per year, diaspora programme. Final target: 54 active federations and more than 1,500 athletes in continental competition by 2028.',
  },
};
