import type { NavItem } from './types';

// Top-level nav (the print "Sommaire" becomes this menu).
// The four Programme slides are grouped under one item.
export const NAV: NavItem[] = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'candidat', label: 'Le candidat' },
  { id: 'contexte', label: 'Contexte' },
  { id: 'moment-demographie', label: 'Moment africain' },
  { id: 'diagnostic', label: 'Diagnostic' },
  { id: 'tendances', label: 'Tendances' },
  {
    id: 'programme-piliers',
    label: 'Programme',
    children: [
      { id: 'programme-piliers', label: 'Trois piliers' },
      { id: 'programme-chantiers', label: 'Dix chantiers' },
      { id: 'programme-doctrine', label: 'Doctrine des 54' },
      { id: 'programme-modele', label: 'Modèle économique' },
    ],
  },
  { id: 'feuille-de-route', label: 'Feuille de route' },
  { id: 'echeance', label: '24 juin' },
  { id: 'recommandations', label: 'Recommandations' },
];

// Map every section id → the nav id that should light up for it.
export const SCROLL_SPY_PARENT: Record<string, string> = {
  'moment-mobile': 'moment-demographie',
  'etudes-cas': 'diagnostic',
  swot: 'diagnostic',
  'programme-chantiers': 'programme-piliers',
  'programme-doctrine': 'programme-piliers',
  'programme-modele': 'programme-piliers',
  soutenir: 'recommandations',
};
