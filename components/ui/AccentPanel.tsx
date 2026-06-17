import type { ReactNode } from 'react';

type Tone = 'cinnamon' | 'carbon' | 'olive' | 'brandy' | 'walnut' | 'vanilla';

/** Coloured callout block (deck's Cinnamon/Carbon/Olive/Vanilla panels). */
export default function AccentPanel({
  tone,
  title,
  children,
  className = '',
}: {
  tone: Tone;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`panel panel--${tone} ${className}`.trim()}>
      {title && <div className="panel-title">{title}</div>}
      {children}
    </div>
  );
}
