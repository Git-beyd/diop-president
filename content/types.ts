// Typed content model for the Yakhya Diop / WAKO Africa site.
// All verbatim French copy + data live in content/* so sections stay declarative.

export type Stat = {
  value: string; // e.g. "135", "2,5 Mds", "+60 %"
  num?: number; // numeric part for the count-up animation (optional)
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  color?: 'ink' | 'brandy' | 'cinnamon';
};

export type BarDatum = {
  label: string;
  value: number;
  display?: string; // override the printed value, e.g. "53 %"
  emphasis?: boolean; // → Brandy; otherwise Cinnamon (or grey if greyBase)
};

export type LineSeries = {
  name: string;
  points: { x: string; y: number }[];
  kind: 'realise' | 'projection';
};

export type TimelineItem = { year: string; text: string };
export type Milestone = { key: string; text: string };
export type SwotCell = { title: string; items: string[] };
export type Pillar = { roman: string; title: string; text: string };
export type CaseStudy = { title: string; sub?: string; body: string; result: string };
export type DoctrinePart = { title: string; lead: string; items: string[] };
export type NumberedItem = { n: string; title: string; desc: string };

export type NavItem = {
  id: string;
  label: string;
  children?: { id: string; label: string }[];
};
