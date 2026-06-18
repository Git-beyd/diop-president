// Shared / chrome strings (nav, buttons, form, cookie banner, footer, meta copy).
// Per-section body copy lives in each section's co-located *.content.ts file.

import type { Locale } from './locale';

type Ui = {
  // Brand / meta copy
  brandRole: string;
  office: string;
  slogan: string;
  tagline: string;
  closing: string;

  // Language switcher
  language: string;
  languageFr: string;
  languageEn: string;
  switchToFr: string;
  switchToEn: string;

  // Buttons / CTAs
  support: string;
  supportCandidacy: string;
  discoverProgramme: string;
  downloadProgramme: string;

  // Menu
  menu: string;
  openMenu: string;
  closeMenu: string;
  siteSections: string;

  // Presentation video
  video: {
    watch: string;
    title: string;
    close: string;
    unsupported: string;
  };

  // Nav item labels, keyed by section id
  nav: Record<string, string>;

  // Support form
  form: {
    title: string;
    lede: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    successTitle: string;
    successBody: string;
    errorRequired: string;
    errorEmail: string;
    errorGeneric: string;
    optional: string;
    close: string;
  };

  // Cookie consent
  cookie: {
    message: string;
    accept: string;
    decline: string;
  };

  // Footer
  footer: {
    blurb: string;
    navigation: string;
    contactSocials: string;
    rights: string;
  };
};

export const ui: Record<Locale, Ui> = {
  fr: {
    brandRole: 'Candidat · WAKO Africa',
    office:
      'Candidature à la présidence — Confédération Africaine de Kickboxing · WAKO Africa',
    slogan: 'Construire la confiance, révéler les champions !',
    tagline: 'Une présidence qui sert. Rien d’autre.',
    closing: 'Soutenir Yakhya Diop, c’est soutenir le kickboxing africain !',

    language: 'Langue',
    languageFr: 'FR',
    languageEn: 'EN',
    switchToFr: 'Passer en français',
    switchToEn: 'Switch to English',

    support: 'Soutenir',
    supportCandidacy: 'Soutenir la candidature',
    discoverProgramme: 'Découvrir le programme',
    downloadProgramme: 'Télécharger le programme',

    menu: 'Menu',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    siteSections: 'Sections du site',

    video: {
      watch: 'Voir la présentation',
      title: 'Présentation de Yakhya Diop',
      close: 'Fermer la vidéo',
      unsupported: 'Votre navigateur ne peut pas lire cette vidéo.',
    },

    nav: {
      introduction: 'Introduction',
      candidat: 'Le candidat',
      contexte: 'Contexte',
      'moment-demographie': 'Moment africain',
      diagnostic: 'Diagnostic',
      tendances: 'Tendances',
      'programme-piliers': 'Programme',
      'programme-piliers-child': 'Trois piliers',
      'programme-chantiers': 'Dix chantiers',
      'programme-doctrine': 'Doctrine des 54',
      'programme-modele': 'Modèle économique',
      'feuille-de-route': 'Feuille de route',
      echeance: '24 juin',
      recommandations: 'Recommandations',
      soutenir: 'Soutenir',
    },

    form: {
      title: 'Soutenir la candidature',
      lede: 'Rejoignez le mouvement. Remplissez ce formulaire et notre équipe vous recontactera.',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'Email',
      phone: 'Téléphone',
      message: 'Message',
      messagePlaceholder: 'Votre message de soutien…',
      submit: 'Envoyer mon soutien',
      sending: 'Envoi en cours…',
      successTitle: 'Merci pour votre soutien !',
      successBody:
        'Votre message a bien été transmis à l’équipe de campagne. Nous vous recontacterons bientôt.',
      errorRequired: 'Ce champ est requis.',
      errorEmail: 'Veuillez saisir une adresse email valide.',
      errorGeneric:
        'Une erreur est survenue. Merci de réessayer dans un instant.',
      optional: 'facultatif',
      close: 'Fermer',
    },

    cookie: {
      message:
        'Ce site utilise des cookies pour mémoriser vos préférences (langue, consentement) et améliorer votre expérience.',
      accept: 'Accepter',
      decline: 'Refuser',
    },

    footer: {
      blurb:
        'Candidature à la présidence de la Confédération Africaine de Kickboxing — WAKO Africa.',
      navigation: 'Navigation',
      contactSocials: 'Contact & réseaux',
      rights: 'Comité de campagne Yakhya Diop',
    },
  },

  en: {
    brandRole: 'Candidate · WAKO Africa',
    office:
      'Candidacy for the presidency — African Kickboxing Confederation · WAKO Africa',
    slogan: 'Build trust, reveal champions!',
    tagline: 'A presidency that serves. Nothing else.',
    closing: 'Supporting Yakhya Diop means supporting African kickboxing!',

    language: 'Language',
    languageFr: 'FR',
    languageEn: 'EN',
    switchToFr: 'Passer en français',
    switchToEn: 'Switch to English',

    support: 'Support',
    supportCandidacy: 'Support the candidacy',
    discoverProgramme: 'Discover the programme',
    downloadProgramme: 'Download the programme',

    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    siteSections: 'Site sections',

    video: {
      watch: 'Watch the presentation',
      title: 'Yakhya Diop — presentation',
      close: 'Close video',
      unsupported: 'Your browser cannot play this video.',
    },

    nav: {
      introduction: 'Introduction',
      candidat: 'The candidate',
      contexte: 'Context',
      'moment-demographie': 'African moment',
      diagnostic: 'Diagnosis',
      tendances: 'Trends',
      'programme-piliers': 'Programme',
      'programme-piliers-child': 'Three pillars',
      'programme-chantiers': 'Ten projects',
      'programme-doctrine': 'Doctrine of the 54',
      'programme-modele': 'Economic model',
      'feuille-de-route': 'Roadmap',
      echeance: 'June 24',
      recommandations: 'Recommendations',
      soutenir: 'Support',
    },

    form: {
      title: 'Support the candidacy',
      lede: 'Join the movement. Fill in this form and our team will get back to you.',
      firstName: 'First name',
      lastName: 'Last name',
      email: 'Email',
      phone: 'Phone',
      message: 'Message',
      messagePlaceholder: 'Your message of support…',
      submit: 'Send my support',
      sending: 'Sending…',
      successTitle: 'Thank you for your support!',
      successBody:
        'Your message has been sent to the campaign team. We will get back to you soon.',
      errorRequired: 'This field is required.',
      errorEmail: 'Please enter a valid email address.',
      errorGeneric: 'Something went wrong. Please try again in a moment.',
      optional: 'optional',
      close: 'Close',
    },

    cookie: {
      message:
        'This site uses cookies to remember your preferences (language, consent) and improve your experience.',
      accept: 'Accept',
      decline: 'Decline',
    },

    footer: {
      blurb:
        'Candidacy for the presidency of the African Kickboxing Confederation — WAKO Africa.',
      navigation: 'Navigation',
      contactSocials: 'Contact & socials',
      rights: 'Yakhya Diop campaign committee',
    },
  },
};
