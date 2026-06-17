import type { CSSProperties } from "react";
import type { Stat } from "@/content/types";
import Counter from "@/components/Counter";

/** Big Bebas figures with Manrope labels. Animates the numeric part via Counter. */
export default function StatGrid({
  stats,
  columns,
  className = "",
}: {
  stats: Stat[];
  columns?: number;
  className?: string;
}) {
  const style = columns
    ? ({ gridTemplateColumns: `repeat(${columns}, 1fr)` } as CSSProperties)
    : ({
        gridTemplateColumns: `repeat(${stats.length}, 1fr)`,
      } as CSSProperties);
  return (
    <div className={`stat-grid reveal ${className}`.trim()} style={style}>
      {stats.map((s, i) => (
        <div className="stat" key={i}>
          <div className={`stat-num tabnum ${s.color ?? ""}`}>
            {s.num != null ? (
              <>
                {s.prefix}
                <Counter to={s.num} />
                {s.suffix}
              </>
            ) : (
              s.value
            )}
          </div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
