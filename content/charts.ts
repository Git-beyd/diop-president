import type { BarDatum, LineSeries, TimelineItem } from './types';
import type { Locale } from './locale';

// §4 Contexte mondial — répartition des 135 fédérations (2025)
export const fed135: Record<Locale, BarDatum[]> = {
  fr: [
    { label: 'Europe', value: 47 },
    { label: 'Asie', value: 39 },
    { label: 'Afrique', value: 24, emphasis: true },
    { label: 'Amériques', value: 24 },
    { label: 'Océanie', value: 2 },
  ],
  en: [
    { label: 'Europe', value: 47 },
    { label: 'Asia', value: 39 },
    { label: 'Africa', value: 24, emphasis: true },
    { label: 'Americas', value: 24 },
    { label: 'Oceania', value: 2 },
  ],
};
export const fed135Max = 50;

export const wakoTimeline: Record<Locale, TimelineItem[]> = {
  fr: [
    { year: '1977', text: 'Fondation de WAKO, organe mondial de gouvernance du kickboxing amateur.' },
    { year: '2017', text: 'Discipline officielle des World Games et des World Combat Games. Sept disciplines codifiées, tatami et ring.' },
    { year: '2018', text: 'Reconnaissance provisoire du CIO (Tokyo). Le kickboxing entre dans la famille olympique.' },
    { year: '2021', text: 'Reconnaissance pleine et entière par la 138e Session du CIO à Tokyo.' },
  ],
  en: [
    { year: '1977', text: 'Founding of WAKO, the world governing body for amateur kickboxing.' },
    { year: '2017', text: 'Official discipline of the World Games and World Combat Games. Seven codified disciplines, tatami and ring.' },
    { year: '2018', text: 'Provisional IOC recognition (Tokyo). Kickboxing enters the Olympic family.' },
    { year: '2021', text: 'Full and definitive recognition by the 138th IOC Session in Tokyo.' },
  ],
};

// §6 Le moment africain — part de l'Afrique dans le mobile money mondial (2024)
export const mobileMoney: Record<Locale, BarDatum[]> = {
  fr: [
    { label: 'Comptes enregistrés', value: 53, display: '53 %' },
    { label: 'Valeur des transactions', value: 66, display: '66 %' },
    { label: 'Volume des transactions', value: 74, display: '74 %' },
  ],
  en: [
    { label: 'Registered accounts', value: 53, display: '53%' },
    { label: 'Transaction value', value: 66, display: '66%' },
    { label: 'Transaction volume', value: 74, display: '74%' },
  ],
};
export const mobileMoneyMax = 100;

// §10 Tendance & prévisions — deux courbes
export const participations: Record<Locale, LineSeries[]> = {
  fr: [
    { name: 'Réalisé', kind: 'realise', points: [{ x: '2022', y: 250 }, { x: '2024', y: 580 }] },
    { name: 'Projection de mandat', kind: 'projection', points: [{ x: '2024', y: 580 }, { x: '2026', y: 850 }, { x: '2028', y: 1200 }] },
  ],
  en: [
    { name: 'Achieved', kind: 'realise', points: [{ x: '2022', y: 250 }, { x: '2024', y: 580 }] },
    { name: 'Mandate projection', kind: 'projection', points: [{ x: '2024', y: 580 }, { x: '2026', y: 850 }, { x: '2028', y: 1200 }] },
  ],
};
export const participationsX = ['2022', '2024', '2026', '2028'];

export const federations: Record<Locale, LineSeries[]> = {
  fr: [
    { name: 'Réalisé', kind: 'realise', points: [{ x: '2025', y: 25 }] },
    { name: 'Projection de mandat', kind: 'projection', points: [{ x: '2025', y: 25 }, { x: '2027', y: 40 }, { x: '2029', y: 55 }] },
  ],
  en: [
    { name: 'Achieved', kind: 'realise', points: [{ x: '2025', y: 25 }] },
    { name: 'Mandate projection', kind: 'projection', points: [{ x: '2025', y: 25 }, { x: '2027', y: 40 }, { x: '2029', y: 55 }] },
  ],
};
export const federationsX = ['2025', '2027', '2029'];

// §14 Programme — structure cible des ressources à l'horizon 2029
export const resources: Record<Locale, BarDatum[]> = {
  fr: [
    { label: 'Licences digitales', value: 35, display: '35', emphasis: true },
    { label: 'Partenariats privés', value: 30, display: '30' },
    { label: 'Programmes WAKO & olympiques', value: 20, display: '20' },
    { label: "Conventions d'États", value: 15, display: '15' },
  ],
  en: [
    { label: 'Digital licences', value: 35, display: '35', emphasis: true },
    { label: 'Private partnerships', value: 30, display: '30' },
    { label: 'WAKO & Olympic programmes', value: 20, display: '20' },
    { label: 'State agreements', value: 15, display: '15' },
  ],
};
export const resourcesMax = 40;
