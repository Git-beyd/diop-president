import type { Locale } from '@/content/locale';

type BioItem = {
  title: string;
  body: string;
};

type CandidatContent = {
  portraitAlt: string;
  title: string;
  lede: string;
  refsLabel: string;
  refs: string[];
  bandName: string;
  bandTag: string;
  parcoursLabel: string;
  bio: BioItem[];
};

export const candidatContent: Record<Locale, CandidatContent> = {
  fr: {
    portraitAlt: 'Yakhya Diop en survêtement WAKO',
    title: 'Le candidat',
    lede: 'Découvrez le parcours, l’expérience et les convictions qui portent cette candidature.',
    refsLabel: 'Références',
    refs: [
      'JO Dakar 2026',
      'JO Paris 2024',
      'BCEAO',
      'Ministère des Finances du Sénégal',
      'Inspection Générale d’État',
      'Banque Agricole',
      'Caisse des Dépôts et Consignations',
      'AXA',
      'Web Summit',
      'UNICEF',
      'M6',
      'BHS',
      'BDK',
      'RTL',
    ],
    bandName: 'Yakhya Diop',
    bandTag: 'Un profil de bâtisseur : sport, technologie, gouvernance',
    parcoursLabel: 'Parcours',
    bio: [
      {
        title: 'Président.',
        body: 'Fédération Sénégalaise de Kickboxing et Disciplines Associées (membre officiel WAKO).',
      },
      {
        title: 'Ingénieur expert en informatique.',
        body: 'SUPINFO International University, Paris. Doctorant en cybersécurité et Open Banking (ESP-UCAD, Dakar).',
      },
      {
        title: 'Coordonnateur Général d’événements.',
        body: 'Gestion de projets d’envergure internationale et de comités de pilotage.',
      },
      {
        title: 'Harvard Business School. Executive Education.',
        body: 'Stratégie, leadership et management.',
      },
      {
        title: 'Plus de 16 ans d’expérience. Président et associés dans plusieurs entreprises (+80 collaborateurs).',
        body: 'Cybersécurité, audit, conformité, R&D, Transformation digitale, Transport, sport et événementiel.',
      },
    ],
  },
  en: {
    portraitAlt: 'Yakhya Diop in a WAKO tracksuit',
    title: 'The candidate',
    lede: 'Discover the career, the experience and the convictions behind this candidacy.',
    refsLabel: 'References',
    refs: [
      'JO Dakar 2026',
      'JO Paris 2024',
      'BCEAO',
      'Senegal Ministry of Finance',
      'General State Inspectorate',
      'Banque Agricole',
      'Caisse des Dépôts et Consignations',
      'AXA',
      'Web Summit',
      'UNICEF',
      'M6',
      'BHS',
      'BDK',
      'RTL',
    ],
    bandName: 'Yakhya Diop',
    bandTag: 'A builder’s profile: sport, technology, governance',
    parcoursLabel: 'Career',
    bio: [
      {
        title: 'President.',
        body: 'Senegalese Federation of Kickboxing and Associated Disciplines (official WAKO member).',
      },
      {
        title: 'Expert computer engineer.',
        body: 'SUPINFO International University, Paris. PhD candidate in cybersecurity and Open Banking (ESP-UCAD, Dakar).',
      },
      {
        title: 'General Events Coordinator.',
        body: 'Management of internationally scaled projects and steering committees.',
      },
      {
        title: 'Harvard Business School. Executive Education.',
        body: 'Strategy, leadership and management.',
      },
      {
        title: 'Over 16 years of experience. President and partner in several companies (80+ staff).',
        body: 'Cybersecurity, audit, compliance, R&D, digital transformation, transport, sport and events.',
      },
    ],
  },
};
