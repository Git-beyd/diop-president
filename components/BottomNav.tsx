'use client';

const LABELS = [
  'Accueil',
  'Profil',
  'Vision',
  'Bilan',
  'Programme',
  'Leader',
  '100 jours',
  'Votez',
];

export default function BottomNav({
  current,
  total,
  goTo,
}: {
  current: number;
  total: number;
  goTo: (i: number) => void;
}) {
  return (
    <nav className="nav-bottom">
      <button
        className="nav-arrow"
        onClick={() => goTo(current - 1)}
        disabled={current === 0}
        type="button"
        aria-label="Précédent"
      >
        ←
      </button>
      <div className="nav-dots">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            className={`nav-dot${i === current ? ' active' : ''}`}
            data-label={LABELS[i]}
            onClick={() => goTo(i)}
            type="button"
            aria-label={LABELS[i]}
          />
        ))}
      </div>
      <button
        className="nav-arrow"
        onClick={() => goTo(current + 1)}
        disabled={current === total - 1}
        type="button"
        aria-label="Suivant"
      >
        →
      </button>
      <div className="nav-counter">
        <strong>{String(current + 1).padStart(2, '0')}</strong> / {String(total).padStart(2, '0')}
      </div>
    </nav>
  );
}
