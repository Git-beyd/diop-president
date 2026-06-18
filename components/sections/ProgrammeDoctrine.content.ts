import type { Locale } from '@/content/locale';

type Part = {
  title: string;
  sub: string;
  items: string[];
};

type ProgrammeDoctrineContent = {
  title: string;
  lede: string;
  panelTitle: string;
  panelBody: string;
  parts: Part[];
};

export const programmeDoctrineContent: Record<Locale, ProgrammeDoctrineContent> = {
  fr: {
    title: 'Programme 2026-2030',
    lede: 'La doctrine des 54 : un palier par fédération, un plan par pays.',
    panelTitle: 'Transversal aux trois paliers :',
    panelBody:
      'Plateforme digitale continentale (licences, compétitions, paiements mobile money) et reddition de comptes trimestrielle.',
    parts: [
      {
        title: 'Partie 1 : Fondations',
        sub: 'Exister, répertorier, compétir',
        items: [
          'Kit d’existence : statuts, reconnaissance ministérielle, affiliation WAKO.',
          'Kit fédération offert (5 000 € à 10 000 € par fédération : tatamis, gants, paos).',
          'Un entraîneur certifié et un arbitre formé dès l’an 1 par fédération.',
          'Site web, logo et licences digitales offerts.',
        ],
      },
      {
        title: 'Partie 2 : Croissance',
        sub: 'Structurer, former, rayonner',
        items: [
          'Championnat national annuel soutenu par la confédération.',
          'Écoles d’arbitres et d’entraîneurs dans chaque zone.',
          'Conventions d’État : sport scolaire, police, armée.',
          'Programmes féminins avec objectifs chiffrés.',
        ],
      },
      {
        title: 'Partie 3 : Excellence',
        sub: 'Gagner pour l’Afrique',
        items: [
          'Team WAKO Africa : bourses, camps, préparation mondiale.',
          'Organisation tournante des événements continentaux.',
          'Programme diaspora : les champions reviennent former.',
          'Préparation World Games et échéances olympiques.',
        ],
      },
    ],
  },
  en: {
    title: 'Programme 2026-2030',
    lede: 'The doctrine of the 54: one tier per federation, one plan per country.',
    panelTitle: 'Cutting across all three tiers:',
    panelBody:
      'A continental digital platform (licences, competitions, mobile money payments) and quarterly accountability reporting.',
    parts: [
      {
        title: 'Part 1: Foundations',
        sub: 'Exist, register, compete',
        items: [
          'Existence kit: statutes, ministerial recognition, WAKO affiliation.',
          'Federation kit provided free (€5,000 to €10,000 per federation: tatamis, gloves, kick pads).',
          'One certified coach and one trained referee from year 1 per federation.',
          'Website, logo and digital licences provided free.',
        ],
      },
      {
        title: 'Part 2: Growth',
        sub: 'Structure, train, shine',
        items: [
          'Annual national championship backed by the confederation.',
          'Schools for referees and coaches in every zone.',
          'State agreements: school sport, police, army.',
          'Women’s programmes with quantified targets.',
        ],
      },
      {
        title: 'Part 3: Excellence',
        sub: 'Winning for Africa',
        items: [
          'Team WAKO Africa: scholarships, camps, world-level preparation.',
          'Rotating hosting of continental events.',
          'Diaspora programme: champions return to train others.',
          'World Games preparation and Olympic milestones.',
        ],
      },
    ],
  },
};
