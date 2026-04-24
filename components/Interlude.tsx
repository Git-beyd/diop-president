export default function Interlude() {
  return (
    <section className="interlude">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/photo-01.JPG"
        alt=""
        aria-hidden
        className="interlude-bg"
        loading="lazy"
      />
      <div className="interlude-overlay" aria-hidden />
      <div className="interlude-content">
        <div className="interlude-kicker reveal">
          Principe directeur de la candidature
        </div>
        <blockquote className="interlude-quote reveal d1">
          « Un Président ne doit rien demander à ceux qui votent pour lui
          qu&apos;il ne soit prêt à offrir à ceux qui votent contre lui. »
        </blockquote>
        <cite className="interlude-cite reveal d2">
          Yakhya Diop · Lettre aux fédérations, avril 2026
        </cite>
      </div>
    </section>
  );
}
