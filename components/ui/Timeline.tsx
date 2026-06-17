import type { TimelineItem } from '@/content/types';

/** Vertical date timeline (Contexte mondial: 1977 / 2017 / 2018 / 2021). */
export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="timeline reveal">
      {items.map((it) => (
        <li className="timeline-item" key={it.year}>
          <span className="timeline-year tabnum">{it.year}</span>
          <span className="timeline-text">{it.text}</span>
        </li>
      ))}
    </ol>
  );
}
