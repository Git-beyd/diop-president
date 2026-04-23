'use client';
import { useEffect, useRef, useState } from 'react';

const BARS = [
  { h: 30, d: 0.6, val: '150', year: '20' },
  { h: 42, d: 0.75, val: '210', year: '21' },
  { h: 55, d: 0.9, val: '275', year: '22' },
  { h: 68, d: 1.05, val: '340', year: '23' },
  { h: 78, d: 1.2, val: '395', year: '24' },
  { h: 92, d: 1.35, val: '470', year: '25' },
  { h: 100, d: 1.5, val: '500+', year: '26' },
];

type StatProps = {
  target: number;
  plus?: boolean;
  label: React.ReactNode;
  backTitle: string;
  backText: string;
  iconPrefix?: React.ReactNode;
  fontSize?: string;
  animate: boolean;
};

function StatCard({
  target,
  plus,
  label,
  backTitle,
  backText,
  iconPrefix,
  fontSize,
  animate,
}: StatProps) {
  const [flipped, setFlipped] = useState(false);
  const [value, setValue] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    if (!animate || doneRef.current) return;
    doneRef.current = true;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * ease));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animate, target]);

  return (
    <div
      className={`stat-card${flipped ? ' flipped' : ''}`}
      onClick={() => setFlipped((f) => !f)}
    >
      <div className="stat-face">
        <div>
          <div className="stat-num" style={fontSize ? { fontSize } : undefined}>
            {iconPrefix}
            <span>{value}</span>
            {plus && <span className="plus">+</span>}
          </div>
          <div className="stat-label">{label}</div>
        </div>
        <div className="stat-flip-hint">▸ Cliquer pour détail</div>
      </div>
      <div className="stat-face back">
        <div>
          <div className="stat-back-title">{backTitle}</div>
          <p>{backText}</p>
        </div>
        <div className="stat-flip-hint">▸ Retour</div>
      </div>
    </div>
  );
}

export default function SlideBilan({ active }: { active: boolean }) {
  return (
    <section className={`slide${active ? ' active' : ''}`} id="s4">
      <div className="bg-accent" />
      <div className="wraps" />

      <div className="content">
        <div className="bilan-head">
          <div className="eyebrow reveal">Bilan — Fédération Sénégalaise</div>
          <h2 className="slide-heading reveal d1">
            Des Résultats
            <br />
            <em>Concrets</em>
          </h2>
          <div className="gold-line reveal d2" />
        </div>

        <div className="bilan-left">
          <div className="stats-grid reveal d3">
            <StatCard
              animate={active}
              target={12}
              plus
              label={
                <>
                  Championnats
                  <br />
                  Nationaux Organisés
                </>
              }
              backTitle="Circuit national"
              backText="Ligue nationale structurée, compétitions annuelles, catégories junior & senior hommes/femmes, arbitrage certifié WAKO."
            />
            <StatCard
              animate={active}
              target={5}
              iconPrefix={<>🥇&nbsp;</>}
              fontSize="clamp(2rem, 4vw, 3rem)"
              label={
                <>
                  Médailles WAKO
                  <br />
                  Championnats Afrique
                </>
              }
              backTitle="Palmarès continental"
              backText="Podiums aux Championnats d'Afrique WAKO, représentation régulière du Sénégal aux World Combat Games."
            />
            <StatCard
              animate={active}
              target={500}
              plus
              label={
                <>
                  Athlètes Fédérés
                  <br />& Encadrés
                </>
              }
              backTitle="Base athlétique"
              backText="Pratiquants licenciés à travers les clubs régionaux, programmes jeunes actifs, suivi médical et technique."
            />
          </div>

          <div className="bar-chart reveal d4">
            <div className="bar-chart-title">
              Évolution de la Pratique
              <small>2020 → 2026</small>
            </div>
            <div className="bars">
              {BARS.map((b, i) => (
                <div
                  key={i}
                  className="bar"
                  style={
                    {
                      ['--h' as string]: `${b.h}%`,
                      ['--d' as string]: `${b.d}s`,
                    } as React.CSSProperties
                  }
                  data-val={b.val}
                  data-year={b.year}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="achievements reveal d5">
          <div className="ach-title">Réalisations majeures</div>
          {[
            {
              d: 0.8,
              text: (
                <>
                  Structuration des clubs régionaux et mise en place d'une{' '}
                  <strong style={{ color: 'var(--gold)' }}>
                    ligue nationale compétitive
                  </strong>
                  .
                </>
              ),
            },
            {
              d: 1,
              text: (
                <>
                  Partenariats institutionnels avec les{' '}
                  <strong style={{ color: 'var(--gold)' }}>
                    ministères des Sports et de la Jeunesse
                  </strong>
                  .
                </>
              ),
            },
            {
              d: 1.2,
              text: (
                <>
                  Intégration du kickboxing sénégalais dans l'agenda olympique —{' '}
                  <strong style={{ color: 'var(--gold)' }}>JOJ Dakar 2026</strong>.
                </>
              ),
            },
            {
              d: 1.4,
              text: (
                <>
                  Formation d'
                  <strong style={{ color: 'var(--gold)' }}>
                    arbitres et d'entraîneurs certifiés WAKO
                  </strong>{' '}
                  sur le territoire national.
                </>
              ),
            },
            {
              d: 1.6,
              text: (
                <>
                  Délégation sénégalaise représentée aux{' '}
                  <strong style={{ color: 'var(--gold)' }}>
                    Championnats d'Afrique WAKO
                  </strong>{' '}
                  et World Combat Games.
                </>
              ),
            },
          ].map((a, i) => (
            <div className="ach-item" key={i}>
              <div
                className="ach-check"
                style={{ ['--d2' as string]: `${a.d}s` } as React.CSSProperties}
              >
                <svg viewBox="0 0 20 20">
                  <path d="M4 10 L8 14 L16 6" />
                </svg>
              </div>
              <span>{a.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="slide-label">04 · Bilan</div>
      <div className="slide-num">
        <strong>04</strong> / 08
      </div>
    </section>
  );
}
