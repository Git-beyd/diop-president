import type { CSSProperties } from 'react';
import type { LineSeries } from '@/content/types';

const VB_W = 340;
const VB_H = 210;
const PAD = { l: 38, r: 12, t: 12, b: 30 };

export default function LineChart({
  series,
  xLabels,
  yMax,
  yStep,
  title,
  source,
}: {
  series: LineSeries[];
  xLabels: string[];
  yMax: number;
  yStep: number;
  title?: string;
  source?: string;
}) {
  const plotW = VB_W - PAD.l - PAD.r;
  const plotH = VB_H - PAD.t - PAD.b;
  const xAt = (label: string) => {
    const i = xLabels.indexOf(label);
    return PAD.l + (i / (xLabels.length - 1)) * plotW;
  };
  const yAt = (v: number) => PAD.t + (1 - v / yMax) * plotH;

  const yTicks: number[] = [];
  for (let v = 0; v <= yMax; v += yStep) yTicks.push(v);

  const summary = `${title ?? 'Graphique'} : ${series
    .map((s) => `${s.name} ${s.points.map((p) => `${p.x}=${p.y}`).join(', ')}`)
    .join(' ; ')}.`;

  return (
    <figure className="figure reveal" role="img" aria-label={summary}>
      {title && <figcaption className="figure-title">{title}</figcaption>}
      <svg className="chart-svg" viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="xMidYMid meet">
        {/* gridlines + y labels */}
        <g className="chart-grid">
          {yTicks.map((v) => (
            <line key={v} x1={PAD.l} x2={VB_W - PAD.r} y1={yAt(v)} y2={yAt(v)} />
          ))}
        </g>
        <g>
          {yTicks.map((v) => (
            <text key={v} className="chart-label" x={PAD.l - 6} y={yAt(v) + 4} textAnchor="end">
              {v}
            </text>
          ))}
          {xLabels.map((l) => (
            <text key={l} className="chart-label" x={xAt(l)} y={VB_H - 8} textAnchor="middle">
              {l}
            </text>
          ))}
        </g>
        {/* series */}
        {series.map((s, si) => {
          const pts = s.points.map((p) => ({ x: xAt(p.x), y: yAt(p.y) }));
          const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
          let len = 0;
          for (let i = 1; i < pts.length; i++)
            len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
          return (
            <g key={si}>
              {pts.length > 1 && (
                <path className={`line-path ${s.kind}`} d={d} style={{ '--len': len } as CSSProperties} />
              )}
              {pts.map((p, i) => (
                <circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r={3}
                  fill="var(--white)"
                  stroke={s.kind === 'realise' ? 'var(--brandy)' : 'var(--cinnamon)'}
                  strokeWidth={2}
                />
              ))}
            </g>
          );
        })}
      </svg>
      <div className="chart-legend">
        {series.map((s) => (
          <span key={s.name}>
            <i style={{ background: s.kind === 'realise' ? 'var(--brandy)' : 'var(--cinnamon)' }} />
            {s.name}
          </span>
        ))}
      </div>
      {source && <figcaption>{source}</figcaption>}
    </figure>
  );
}
