import type { CSSProperties } from 'react';
import type { BarDatum } from '@/content/types';

function fillClass(d: BarDatum, greyBase?: boolean) {
  if (d.emphasis) return 'fill-brandy';
  return greyBase ? 'fill-grey' : 'fill-cinnamon';
}

/** Pure-CSS bar chart. orientation 'v' (vertical) or 'h' (horizontal). */
export default function BarChart({
  data,
  max,
  orientation = 'h',
  greyBase = false,
  title,
  source,
  ariaLabel,
}: {
  data: BarDatum[];
  max: number;
  orientation?: 'v' | 'h';
  greyBase?: boolean;
  title?: string;
  source?: string;
  ariaLabel?: string;
}) {
  const summary =
    ariaLabel ??
    `${title ?? 'Graphique'} : ${data.map((d) => `${d.label} ${d.display ?? d.value}`).join(', ')}.`;
  return (
    <figure className="figure reveal" role="img" aria-label={summary}>
      {title && <figcaption className="figure-title">{title}</figcaption>}
      {orientation === 'v' ? (
        <div className="barv">
          {data.map((d, i) => (
            <div
              className="barv-col"
              key={i}
              style={{ '--h': `${(d.value / max) * 100}%` } as CSSProperties}
            >
              <span className="barv-val tabnum">{d.display ?? d.value}</span>
              <span className={`barv-fill ${fillClass(d, greyBase)}`} />
              <span className="barv-cat">{d.label}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="barh">
          {data.map((d, i) => (
            <div className="barh-row" key={i}>
              <span className="barh-cat">{d.label}</span>
              <span className="barh-track">
                <span
                  className={`barh-fill ${fillClass(d, greyBase)}`}
                  style={{ '--w': `${(d.value / max) * 100}%` } as CSSProperties}
                />
                <span className="barh-val tabnum">{d.display ?? d.value}</span>
              </span>
            </div>
          ))}
        </div>
      )}
      {source && <figcaption>{source}</figcaption>}
    </figure>
  );
}
