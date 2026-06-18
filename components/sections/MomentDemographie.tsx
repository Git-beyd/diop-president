'use client';

import QuoteBox from '@/components/ui/QuoteBox';
import Counter from '@/components/Counter';
import { useLocale } from '@/components/LanguageProvider';
import { momentDemographieContent } from './MomentDemographie.content';
import styles from './MomentDemographie.module.css';

export default function MomentDemographie() {
  const { locale } = useLocale();
  const t = momentDemographieContent[locale];

  return (
    <section id="moment-demographie" className={`section ${styles.section}`}>
      <div className={styles.inner}>
        {/* Top-left: title + sub-line, then Dakar 2026 block */}
        <div className={`${styles.lead} reveal`}>
          <h2 className={styles.title}>{t.title}</h2>
          <p className={styles.sub}>{t.sub}</p>

          <div className={styles.dakar}>
            <h3 className={styles.dakarHead}>{t.dakarHead}</h3>
            <p className={styles.dakarText}>{t.dakarText}</p>
          </div>
        </div>

        {/* Top-right: olive QuoteBox */}
        <QuoteBox
          className={`${styles.quote} reveal d2`}
          quote={t.quote}
          name={t.quoteName}
          role={t.quoteRole}
        />

        {/* Bottom: three big stats across the full width */}
        <div className={`${styles.stats} reveal`}>
          <div className={styles.statRow}>
            <div className={styles.stat}>
              <div className={styles.statNum}>
                <Counter to={19} />
              </div>
              <div className={styles.statLabel}>{t.statMedianLabel}</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNum}>{t.stat2050Num}</div>
              <div className={styles.statLabel}>{t.stat2050Label}</div>
            </div>
            <div className={styles.stat}>
              <div className={`${styles.statNum} ${styles.brandy}`}>
                +<Counter to={60} /> %
              </div>
              <div className={styles.statLabel}>{t.statUnder25Label}</div>
            </div>
          </div>
        </div>

        <p className={styles.source}>{t.source}</p>
      </div>
    </section>
  );
}
