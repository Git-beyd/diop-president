'use client';

export default function SlideCTA({ active }: { active: boolean }) {
  return (
    <section className={`slide${active ? ' active' : ''}`} id="s8">
      <div className="bg-photo" />
      <div className="overlay" />

      <div className="content">
        <div className="cta-flags reveal">
          <span className="f-g" />
          <span className="f-y" />
          <span className="f-r" />
        </div>
        <div className="cta-eyebrow reveal d1">Ensemble, construisons</div>
        <div className="cta-heading reveal d2">
          L'Afrique
          <br />
          du Kick<span>boxing</span>
        </div>
        <p className="cta-sub reveal d3">
          Votre vote est un vote pour l'unité africaine, l'excellence sportive
          et une nouvelle ère du kickboxing continental.
        </p>
        <div className="gold-line reveal d3" style={{ margin: '0 auto' }} />
        <button className="cta-btn reveal d4" type="button">
          VOTEZ DIOP <span style={{ opacity: 0.6 }}>—</span> PRÉSIDENT WAKO AFRICA
        </button>
        <div className="cta-signature reveal d5">
          Fédération Sénégalaise de Kickboxing &amp; Muay Thaï · Dakar, Sénégal
        </div>
        <div className="cta-contacts reveal d5">
          <a href="mailto:contact@yakhyapresident.org">contact@</a>
          <a href="mailto:presse@yakhyapresident.org">presse@</a>
          <a href="mailto:soutien@yakhyapresident.org">soutien@</a>
          <a href="mailto:equipe@yakhyapresident.org">equipe@</a>
        </div>
      </div>

      <div className="slide-label">08 · Votez</div>
      <div className="slide-num">
        <strong>08</strong> / 08
      </div>
    </section>
  );
}
