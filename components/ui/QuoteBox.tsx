/** Olive Leaf quote block with attribution (Kirsty Coventry, pillars intro…). */
export default function QuoteBox({
  quote,
  name,
  role,
  className = '',
}: {
  quote: string;
  name?: string;
  role?: string;
  className?: string;
}) {
  return (
    <figure className={`quotebox ${className}`.trim()}>
      <span className="qmark" aria-hidden="true">&rdquo;</span>
      <blockquote>{quote}</blockquote>
      {(name || role) && (
        <figcaption>
          {name && <div className="cite-name">{name}</div>}
          {role && <div className="cite-role">{role}</div>}
        </figcaption>
      )}
    </figure>
  );
}
