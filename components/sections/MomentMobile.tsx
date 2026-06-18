"use client";

import BarChart from "@/components/ui/BarChart";
import { mobileMoney, mobileMoneyMax } from "@/content/charts";
import { useLocale } from "@/components/LanguageProvider";
import { momentMobileContent } from "./MomentMobile.content";
import styles from "./MomentMobile.module.css";

export default function MomentMobile() {
  const { locale } = useLocale();
  const t = momentMobileContent[locale];

  return (
    <section id="moment-mobile" className={`section ${styles.section}`}>
      {/* <span className={styles.pageNum} aria-hidden="true">07</span> */}
      <div className={`section-inner ${styles.inner}`}>
        {/* ── Top band: title left, GSMA label right ─────────────── */}
        <header className={`${styles.head} reveal`}>
          <div className={styles.headLeft}>
            <h2 className={styles.title}>{t.title}</h2>
            <p className={styles.lede}>{t.lede}</p>
          </div>
          <p className={styles.gsmaLabel}>{t.gsmaLabel}</p>
        </header>

        {/* ── Body: chart left, figures + implication right ──────── */}
        <div className={styles.body}>
          <div className={`${styles.chartCol} reveal d1`}>
            <BarChart
              data={mobileMoney[locale]}
              max={mobileMoneyMax}
              orientation="h"
              title={t.chartTitle}
            />
            <p className={styles.source}>{t.chartSource}</p>
          </div>

          <div className={styles.dataCol}>
            <ul className={`${styles.figList} reveal d2`}>
              {t.gsma.map((g) => (
                <li key={g.fig} className={styles.figRow}>
                  <span className={`${styles.fig} tabnum`}>{g.fig}</span>
                  <span className={styles.figText}>{g.text}</span>
                </li>
              ))}
            </ul>

            <div className={`${styles.implication} reveal d3`}>
              <div className={styles.implicationTitle}>
                {t.implicationTitle}
              </div>
              <p className={styles.implicationBody}>{t.implicationBody}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
