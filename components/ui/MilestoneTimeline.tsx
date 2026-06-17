import type { Milestone } from '@/content/types';

/** Horizontal dotted roadmap with staggered milestone cards. */
export default function MilestoneTimeline({ items }: { items: Milestone[] }) {
  return (
    <div className="milestones reveal">
      {items.map((m) => (
        <div className="milestone" key={m.key}>
          <div className="milestone-key">{m.key}</div>
          <p>{m.text}</p>
        </div>
      ))}
    </div>
  );
}
