import type { Locale } from '@/content/locale';

type Source = {
  h: string;
  p: string;
};

type ProgrammeModeleContent = {
  title: string;
  lede: string;
  chartTitle: string;
  source: string;
  sources: Source[];
};

export const programmeModeleContent: Record<Locale, ProgrammeModeleContent> = {
  fr: {
    title: 'Programme 2026-2030',
    lede: 'Quatre sources de financement, dans l’ordre.',
    chartTitle: 'Structure cible des ressources à l’horizon 2029 (%)',
    source:
      'Sources : GSMA 2025 (infrastructure de paiement) · pratiques comparées IJF, World Taekwondo, BAL',
    sources: [
      {
        h: 'Licences digitales',
        p: 'Un euro par licencié et par an. Cent mille licenciés changent le destin d’une confédération. L’infrastructure de paiement existe déjà dans toutes les poches africaines.',
      },
      {
        h: 'Partenariats privés',
        p: 'Télécoms, banques, assurances, équipementiers : ces marques investissent massivement dans le sport africain et recherchent des interlocuteurs gouvernés et audités.',
      },
      {
        h: 'Programmes internationaux',
        p: 'Différents fonds de développement du sport et du mouvement olympique, aujourd’hui sous-mobilisés par l’Afrique, demain négociés et captés.',
      },
      {
        h: 'Conventions d’États',
        p: 'Le sport de combat structuré sert les politiques publiques de jeunesse, de santé et de sécurité. Ce dossier se présente, chiffres à l’appui, aux ministères.',
      },
    ],
  },
  en: {
    title: 'Programme 2026-2030',
    lede: 'Four funding sources, in order.',
    chartTitle: 'Target resource structure by 2029 (%)',
    source:
      'Sources: GSMA 2025 (payment infrastructure) · comparative practices IJF, World Taekwondo, BAL',
    sources: [
      {
        h: 'Digital licences',
        p: 'One euro per licence holder per year. One hundred thousand licence holders change the destiny of a confederation. The payment infrastructure already exists in every African pocket.',
      },
      {
        h: 'Private partnerships',
        p: 'Telecoms, banks, insurers, equipment manufacturers: these brands invest heavily in African sport and are looking for governed and audited counterparts.',
      },
      {
        h: 'International programmes',
        p: 'Various sport and Olympic movement development funds, today under-mobilised by Africa, tomorrow negotiated and secured.',
      },
      {
        h: 'State agreements',
        p: 'Structured combat sport serves public policy on youth, health and security. This dossier is presented to ministries, backed by figures.',
      },
    ],
  },
};
