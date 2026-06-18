import type { Locale } from '@/content/locale';

type Milestone = { key: string; text: string };

type FeuilleDeRouteContent = {
  title: string;
  sub: string;
  noteLead: string;
  noteText: string;
  milestones: Milestone[];
};

export const feuilleDeRouteContent: Record<Locale, FeuilleDeRouteContent> = {
  fr: {
    title: 'Feuille de route',
    sub: 'Du premier jour au terme du mandat.',
    noteLead: 'Discipline d’exécution :',
    noteText:
      'chaque jalon est daté, budgété et publié. La crédibilité du mandat se joue dans les cent premiers jours.',
    milestones: [
      {
        key: 'J+100',
        text: 'Compte bancaire actif. Comité juridique installé. Facturation générale émise. Premiers kits clubs expédiés.',
      },
      {
        key: '12 mois',
        text: 'Quatre zones structurées et présidées. Plateforme digitale v1 déployée. Premier camp Team Africa.',
      },
      {
        key: '24 mois',
        text: '30 fédérations équipées. 80 % connectées à la plateforme. Quota d’athlètes renégocié avec WAKO IF.',
      },
      {
        key: '2030',
        text: '54 fédérations actives. 100 000 licenciés digitaux. 40 % de pratiquantes. Podiums mondiaux en hausse de 50 %.',
      },
    ],
  },
  en: {
    title: 'Roadmap',
    sub: 'From the first day to the end of the mandate.',
    noteLead: 'Execution discipline:',
    noteText:
      'every milestone is dated, budgeted and published. The credibility of the mandate is decided in the first hundred days.',
    milestones: [
      {
        key: 'D+100',
        text: 'Bank account active. Legal committee in place. General invoicing issued. First club kits shipped.',
      },
      {
        key: '12 months',
        text: 'Four zones structured and chaired. Digital platform v1 deployed. First Team Africa camp.',
      },
      {
        key: '24 months',
        text: '30 federations equipped. 80% connected to the platform. Athlete quota renegotiated with WAKO IF.',
      },
      {
        key: '2030',
        text: '54 active federations. 100,000 digital licence holders. 40% female practitioners. World podiums up 50%.',
      },
    ],
  },
};
