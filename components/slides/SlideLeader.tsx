'use client';

export default function SlideLeader({ active }: { active: boolean }) {
  return (
    <section className={`slide${active ? ' active' : ''}`} id="s6">
      <div className="bg-photo" />
      <div className="overlay" />

      <div className="content">
        <div className="quote-mark reveal">"</div>
        <div className="main-quote reveal d1">
          Former des champions, c'est d'abord construire{' '}
          <em>un système qui les élève</em> — pas seulement les encadrer le jour
          de la compétition.
        </div>
        <div
          className="gold-line reveal d2"
          style={{ margin: '1rem auto' }}
        />
        <div className="quote-credit reveal d2">
          Le Président — Sur le terrain, aux côtés de ses athlètes
        </div>

        <div className="medals-row reveal d3">
          <div className="medal-badge">🥇 Champion d'Afrique</div>
          <div className="medal-badge">🌍 Représentant le Sénégal</div>
          <div className="medal-badge">🏅 Multi-médaillé WAKO</div>
        </div>
      </div>

      <div className="slide-label">06 · Leader</div>
      <div className="slide-num">
        <strong>06</strong> / 08
      </div>
    </section>
  );
}
