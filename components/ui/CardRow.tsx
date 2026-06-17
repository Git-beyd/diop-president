import type { ReactNode } from 'react';

/** Generic 3-up bordered card row (Études de cas / Doctrine des 54). */
export function CardRow({ children }: { children: ReactNode }) {
  return <div className="card-row reveal">{children}</div>;
}

export function Card({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children: ReactNode;
}) {
  return (
    <article className="card">
      <h3 className="card-title">{title}</h3>
      {sub && <div className="card-sub">{sub}</div>}
      {children}
    </article>
  );
}
