import type { Locale } from '@/content/locale';

type DateRow = { m: string; items: string[] };

type EcheanceContent = {
  title: string;
  lede: string;
  imageAlt: string;
  appuiTitle: string;
  appuiText: string;
  dates: DateRow[];
};

export const echeanceContent: Record<Locale, EcheanceContent> = {
  fr: {
    title: 'Échéance électorale',
    lede: 'Cap sur le 24 juin 2026, Yaoundé.',
    imageAlt:
      'Moments de la campagne : podiums, équipe du Sénégal, soutiens officiels',
    appuiTitle: 'L’appui de l’État sénégalais',
    appuiText:
      'La Présidence, la Primature, le ministère de la Jeunesse et des Sports et le CNOSS nous soutiennent pleinement.',
    dates: [
      {
        m: 'Avril 2026',
        items: [
          'Déclaration officielle.',
          'Lettres et validation des hautes autorités sénégalaises.',
          'Lancement de la campagne Yakhya Président.',
          'Premier contact écrit avec les fédérations.',
        ],
      },
      {
        m: 'Mai 2026',
        items: [
          'Tournée dans les différents pays et zones pour rencontrer les présidents et autorités en Afrique.',
          'Capsules vidéo bilingues.',
          'Dépôt officiel de candidature dans les délais statutaires.',
        ],
      },
      {
        m: 'Juin 2026',
        items: [
          'Consolidation des indécis.',
          'Conférence de presse finale.',
          'Arrivée à Yaoundé en délégation.',
          'Intervention devant l’Assemblée Générale élective le mercredi 24 juin.',
        ],
      },
    ],
  },
  en: {
    title: 'Electoral deadline',
    lede: 'Heading for 24 June 2026, Yaoundé.',
    imageAlt:
      'Campaign moments: podiums, the Senegal team, official support',
    appuiTitle: 'The backing of the Senegalese State',
    appuiText:
      'The Presidency, the Prime Minister’s Office, the Ministry of Youth and Sports and the CNOSS fully support us.',
    dates: [
      {
        m: 'April 2026',
        items: [
          'Official declaration.',
          'Letters and endorsement from senior Senegalese authorities.',
          'Launch of the Yakhya Président campaign.',
          'First written contact with the federations.',
        ],
      },
      {
        m: 'May 2026',
        items: [
          'Tour of the various countries and zones to meet the presidents and authorities across Africa.',
          'Bilingual video capsules.',
          'Official candidacy filing within the statutory deadlines.',
        ],
      },
      {
        m: 'June 2026',
        items: [
          'Consolidating the undecided.',
          'Final press conference.',
          'Arrival in Yaoundé as a delegation.',
          'Address to the elective General Assembly on Wednesday 24 June.',
        ],
      },
    ],
  },
};
