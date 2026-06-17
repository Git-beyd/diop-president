import type { ReactNode } from "react";

type Variant = "white" | "alt" | "dark" | "walnut";

const VARIANT_CLASS: Record<Variant, string> = {
  white: "",
  alt: "section--alt",
  dark: "section--dark",
  walnut: "section--walnut",
};

export default function Section({
  id,
  variant = "white",
  num,
  kicker,
  title,
  titleAccent,
  lede,
  className = "",
  headClassName = "",
  children,
}: {
  id: string;
  variant?: Variant;
  num?: string;
  kicker?: string;
  title?: ReactNode;
  titleAccent?: string;
  lede?: ReactNode;
  className?: string;
  headClassName?: string;
  children: ReactNode;
}) {
  const hasHead = kicker || title || lede;
  return (
    <section
      id={id}
      className={`section ${VARIANT_CLASS[variant]} ${className}`.trim()}
    >
      {/* {num && <span className="section-num" aria-hidden="true">{num}</span>} */}
      <div className="section-inner">
        {hasHead && (
          <header className={`section-head reveal ${headClassName}`.trim()}>
            {kicker && <div className="kicker">{kicker}</div>}
            {title && (
              <h2 className="section-title">
                {title}
                {titleAccent && <span className="accent"> {titleAccent}</span>}
              </h2>
            )}
            {lede && <p className="section-lede">{lede}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
