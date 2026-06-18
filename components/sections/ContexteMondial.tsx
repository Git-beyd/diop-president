"use client";

import BarChart from "@/components/ui/BarChart";
import Timeline from "@/components/ui/Timeline";
import { useLocale } from "@/components/LanguageProvider";
import { fed135, fed135Max, wakoTimeline } from "@/content/charts";
import { contexteMondialContent } from "./ContexteMondial.content";
import styles from "./ContexteMondial.module.css";

export default function ContexteMondial() {
  const { locale } = useLocale();
  const t = contexteMondialContent[locale];

  return (
    <section
      id="contexte"
      className={`section section--tall ${styles.section}`}
    >
      <div className={`section-inner ${styles.inner}`}>
        {/* LEFT: title + sub-line, then chart + caption below */}
        <div className={styles.left}>
          <header className={`reveal ${styles.head}`}>
            <h2 className={styles.title}>{t.title}</h2>
            <p className={styles.sub}>
              {t.subLine1}
              {t.subLine2 && (
                <>
                  <br />
                  {t.subLine2}
                </>
              )}
            </p>
          </header>

          <div className={styles.chartWrap}>
            <BarChart
              data={fed135[locale]}
              max={fed135Max}
              orientation="v"
              greyBase
              title={t.chartTitle}
              source={t.chartSource}
            />
          </div>
        </div>

        {/* RIGHT: vertical date list 1977 / 2017 / 2018 / 2021 */}
        <div className={`reveal d1 ${styles.right}`}>
          <Timeline items={wakoTimeline[locale]} />
        </div>
      </div>
    </section>
  );
}
