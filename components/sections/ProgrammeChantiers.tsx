"use client";

import { useLocale } from "@/components/LanguageProvider";
import { programmeChantiersContent } from "./ProgrammeChantiers.content";
import styles from "./ProgrammeChantiers.module.css";

// Column-major placement so the grid reads 01–04 / 05–08 / 09–10 like the slide.
const COL = ["c1", "c1", "c1", "c1", "c2", "c2", "c2", "c2", "c3", "c3"];
const ROW = ["r1", "r2", "r3", "r4", "r1", "r2", "r3", "r4", "r1", "r2"];

export default function ProgrammeChantiers() {
  const { locale } = useLocale();
  const t = programmeChantiersContent[locale];

  return (
    <section id="programme-chantiers" className="section section--tall">
      <div className="section-inner">
        <div className={styles.wrap}>
          <header className={`${styles.head} reveal`}>
            <h2 className={styles.title}>{t.title}</h2>
            <p className={styles.lede}>{t.lede}</p>
          </header>

          <div className={`${styles.grid} reveal`}>
            {t.chantiers.map((it, i) => (
              <div
                className={`${styles.item} ${styles[COL[i]]} ${styles[ROW[i]]}`}
                key={it.n}
              >
                <span className={styles.num}>{it.n}</span>
                <div>
                  <h3 className={styles.itemTitle}>{it.title}</h3>
                  <p className={styles.itemDesc}>{it.desc}</p>
                </div>
              </div>
            ))}

            <div className={styles.panelCell}>
              <div className={styles.panel}>
                <h3 className={styles.panelTitle}>{t.panelTitle}</h3>
                <p>{t.panelText}</p>
              </div>
            </div>
          </div>

          {/* <span className={styles.pageNum} aria-hidden="true">13</span> */}
        </div>
      </div>
    </section>
  );
}
