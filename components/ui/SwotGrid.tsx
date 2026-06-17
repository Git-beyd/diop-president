import type { SwotCell } from '@/content/types';

/** 4-quadrant SWOT grid with the central S/W/O/T hub. */
export default function SwotGrid({
  force,
  faiblesse,
  opportunites,
  menaces,
}: {
  force: SwotCell;
  faiblesse: SwotCell;
  opportunites: SwotCell;
  menaces: SwotCell;
}) {
  const cells = [force, faiblesse, opportunites, menaces];
  return (
    <div className="swot reveal">
      {cells.map((c) => (
        <div className="swot-cell" key={c.title}>
          <h3>{c.title}</h3>
          <ul>
            {c.items.map((it, i) => (
              <li key={i}>{it}</li>
            ))}
          </ul>
        </div>
      ))}
      <div className="swot-hub" aria-hidden="true">
        <span>S</span>
        <span>W</span>
        <span>O</span>
        <span>T</span>
      </div>
    </div>
  );
}
