import type { CSSProperties } from 'react';

const TONE: Record<string, string> = {
  vanilla: 'var(--vanilla)',
  cinnamon: 'var(--cinnamon)',
  brandy: 'var(--brandy)',
  olive: 'var(--olive)',
  walnut: 'var(--walnut)',
  carbon: 'var(--carbon)',
  white: 'var(--white)',
};

/** Tiled totem glyph used as a faint background texture (aria-hidden). */
export default function TotemPattern({
  tone = 'carbon',
  opacity = 0.05,
  size = 130,
}: {
  tone?: keyof typeof TONE | string;
  opacity?: number;
  size?: number;
}) {
  const style = {
    '--totem-color': TONE[tone] ?? tone,
    '--totem-opacity': opacity,
    '--totem-size': `${size}px`,
  } as CSSProperties;
  return <div className="totem-bg" style={style} aria-hidden="true" />;
}
