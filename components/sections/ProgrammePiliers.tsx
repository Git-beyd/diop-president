'use client';

import { useLocale } from '@/components/LanguageProvider';
import { programmePiliersContent } from './ProgrammePiliers.content';
import styles from './ProgrammePiliers.module.css';

export default function ProgrammePiliers() {
  const { locale } = useLocale();
  const t = programmePiliersContent[locale];

  return (
    <section id="programme-piliers" className={`section ${styles.section}`}>
      <div className={styles.inner}>
        {/* Top band: title block (left) + olive quote panel (top-right, bleeds) */}
        <div className={styles.top}>
          <header className={`${styles.head} reveal`}>
            <h2 className={styles.title}>{t.title}</h2>
            <p className={styles.lede}>{t.lede}</p>
          </header>

          <figure className={`${styles.quote} reveal`}>
            <span className={styles.qmark} aria-hidden="true">&rdquo;</span>
            <blockquote>{t.quote}</blockquote>
          </figure>
        </div>

        {/* Bottom half: three pillars across */}
        <div className={`${styles.pillars} reveal`}>
          {t.pillars.map((p, i) => (
            <div className={styles.pillar} key={p.roman}>
              <div className={styles.mark} aria-hidden="true">
                {Array.from({ length: i + 1 }).map((_, j) => (
                  <span key={j} />
                ))}
              </div>
              <h3 className={styles.pillarTitle}>{p.title}</h3>
              <p className={styles.pillarText}>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
