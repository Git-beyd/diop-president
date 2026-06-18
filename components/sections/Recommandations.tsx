"use client";

import { useLocale } from "@/components/LanguageProvider";
import { recommandationsContent } from "./Recommandations.content";
import styles from "./Recommandations.module.css";

export default function Recommandations() {
  const { locale } = useLocale();
  const t = recommandationsContent[locale];

  return (
    <section id="recommandations" className={`section ${styles.reco}`}>
      <div className={styles.inner}>
        <header className={styles.head}>
          <h2 className={styles.title}>{t.title}</h2>
          <p className={styles.lede}>{t.lede}</p>
        </header>

        <div className={styles.grid}>
          {t.recos.map((it) => (
            <article className={styles.item} key={it.n}>
              <span className={styles.num}>{it.n}</span>
              <div className={styles.body}>
                <h3 className={styles.itemTitle}>{it.title}.</h3>
                <p className={styles.itemDesc}>{it.desc}</p>
              </div>
            </article>
          ))}
        </div>

        {/* <span className={styles.pageNum} aria-hidden="true">18</span> */}
      </div>
    </section>
  );
}
