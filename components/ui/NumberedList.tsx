import type { CSSProperties } from 'react';
import type { NumberedItem } from '@/content/types';

/** Numbered items with big Cinnamon numerals (10 chantiers / 5 recommandations). */
export default function NumberedList({
  items,
  columns = 3,
  className = '',
}: {
  items: NumberedItem[];
  columns?: number;
  className?: string;
}) {
  return (
    <div
      className={`numbered reveal ${className}`.trim()}
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` } as CSSProperties}
    >
      {items.map((it) => (
        <div className="numbered-item" key={it.n}>
          <span className="numbered-num tabnum">{it.n}</span>
          <div>
            <div className="numbered-title">{it.title}</div>
            <p className="numbered-desc">{it.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
