'use client';

import BarChart from '@/components/ui/BarChart';
import { useLocale } from '@/components/LanguageProvider';
import { resources, resourcesMax } from '@/content/charts';
import { programmeModeleContent } from './ProgrammeModele.content';
import styles from './ProgrammeModele.module.css';

export default function ProgrammeModele() {
  const { locale } = useLocale();
  const t = programmeModeleContent[locale];

  // Slide renders the bars smallest-at-top → largest-at-bottom.
  const resourcesChart = [...resources[locale]].reverse();

  return (
    <section id="programme-modele" className={`section ${styles.section}`}>
      <div className={`section-inner ${styles.inner}`}>
        <header className={`reveal ${styles.head}`}>
          <h2 className={styles.title}>{t.title}</h2>
          <p className={styles.lede}>{t.lede}</p>
        </header>

        <div className={styles.body}>
          <div className={`reveal ${styles.chartCol}`}>
            <p className={styles.chartTitle}>{t.chartTitle}</p>
            <BarChart
              data={resourcesChart}
              max={resourcesMax}
              orientation="h"
            />
            <p className={styles.source}>{t.source}</p>
          </div>

          <div className={`reveal d2 ${styles.blocks}`}>
            {t.sources.map((s) => (
              <div key={s.h} className={styles.block}>
                <h3 className={styles.blockHead}>{s.h}</h3>
                <p className={styles.blockBody}>{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
