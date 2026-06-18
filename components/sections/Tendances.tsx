"use client";

import LineChart from "@/components/ui/LineChart";
import { useLocale } from "@/components/LanguageProvider";
import {
  participations,
  participationsX,
  federations,
  federationsX,
} from "@/content/charts";
import { tendancesContent } from "./Tendances.content";
import styles from "./Tendances.module.css";

export default function Tendances() {
  const { locale } = useLocale();
  const t = tendancesContent[locale];

  return (
    <section id="tendances" className={`section ${styles.section}`}>
      <div className={styles.grid}>
        {/* left / center content column */}
        <div className={`${styles.main} reveal`}>
          <h2 className={styles.title}>{t.title}</h2>
          <p className={styles.sub}>{t.sub}</p>

          <div className={styles.charts}>
            <LineChart
              series={participations[locale]}
              xLabels={participationsX}
              yMax={2000}
              yStep={400}
              title={t.participationsTitle}
            />
            <LineChart
              series={federations[locale]}
              xLabels={federationsX}
              yMax={100}
              yStep={20}
              title={t.federationsTitle}
            />
          </div>
        </div>

        {/* right cinnamon rail — bleeds to the slide edge */}
        <aside className={`${styles.rail} reveal`}>
          <h3 className={styles.railTitle}>{t.railTitle}</h3>
          <p className={styles.railBody}>{t.railBody}</p>
        </aside>

        {/* <span className={styles.pageNum} aria-hidden="true">11</span> */}
      </div>
    </section>
  );
}
