'use client';

import { useLocale } from '@/components/LanguageProvider';
import { feuilleDeRouteContent } from './FeuilleDeRoute.content';
import styles from './FeuilleDeRoute.module.css';

type Slot = 'above' | 'below';

const SLOTS: Slot[] = ['below', 'above', 'below', 'above'];

export default function FeuilleDeRoute() {
  const { locale } = useLocale();
  const t = feuilleDeRouteContent[locale];

  return (
    <section id="feuille-de-route" className={`section ${styles.section}`}>
      <span className={styles.pageNum} aria-hidden="true">
        16
      </span>

      <div className={`section-inner ${styles.inner}`}>
        <header className={`reveal ${styles.head}`}>
          <h2 className={styles.title}>{t.title}</h2>
          <p className={styles.sub}>{t.sub}</p>
        </header>

        <div className={`reveal ${styles.board}`}>
          {/* Discipline note — sits above the axis, in the lead gutter */}
          <div className={styles.note}>
            <span className={styles.noteLead}>{t.noteLead}</span>{' '}
            {t.noteText}
          </div>

          {/* horizontal dotted axis, centred vertically across the rail */}
          <div className={styles.axis} aria-hidden="true" />

          {/* 4 evenly-spaced milestone columns; each owns its node + connector */}
          <div className={styles.rail}>
            {t.milestones.map((m, i) => {
              const slot = SLOTS[i];
              return (
                <div
                  className={`${styles.col} ${slot === 'above' ? styles.colAbove : styles.colBelow}`}
                  key={m.key}
                >
                  <Card milestone={m} />
                  <span className={styles.connector} aria-hidden="true" />
                  <span className={styles.node} aria-hidden="true" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Card({ milestone }: { milestone: { key: string; text: string } }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardKey}>{milestone.key}</div>
      <p className={styles.cardText}>{milestone.text}</p>
    </div>
  );
}
