/** 14 references rendered as uniform Bebas text plates (no fabricated logos). */
export default function ReferenceGrid({ items }: { items: string[] }) {
  return (
    <div className="ref-grid reveal" role="list" aria-label="Références et expériences">
      {items.map((r) => (
        <div className="ref-item" role="listitem" key={r}>
          {r}
        </div>
      ))}
    </div>
  );
}
