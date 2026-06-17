import type { Pillar } from '@/content/types';

/** Three programme pillars (I / II / III) with Brandy bar marks. */
export default function PillarRow({ pillars }: { pillars: Pillar[] }) {
  return (
    <div className="pillar-row reveal">
      {pillars.map((p, i) => (
        <div className="pillar" key={p.roman}>
          <div className="pillar-mark" aria-hidden="true">
            {Array.from({ length: i + 1 }).map((_, j) => (
              <span key={j} />
            ))}
          </div>
          <div className="pillar-roman">{p.roman}</div>
          <h3 className="pillar-title">{p.title}</h3>
          <p>{p.text}</p>
        </div>
      ))}
    </div>
  );
}
