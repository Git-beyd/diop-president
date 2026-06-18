"use client";

import { useLocale } from "@/components/LanguageProvider";
import { etudesDeCasContent } from "./EtudesDeCas.content";
import styles from "./EtudesDeCas.module.css";

export default function EtudesDeCas() {
  const { locale } = useLocale();
  const t = etudesDeCasContent[locale];

  return (
    <section id="etudes-cas" className={`section ${styles.section}`}>
      <div className={`section-inner ${styles.inner}`}>
        {/* Header band: big BEBAS title top-left, cinnamon panel bleeds top-right */}
        <div className={`${styles.head} reveal`}>
          <div className={styles.titleWrap}>
            <h2 className={styles.title}>{t.title}</h2>
            <p className={styles.sub}>{t.sub}</p>
          </div>
          <aside className={styles.rule}>
            <div className={styles.ruleTitle}>{t.ruleTitle}</div>
            <p className={styles.ruleBody}>{t.ruleBody}</p>
          </aside>
        </div>

        <hr className={styles.divider} aria-hidden="true" />

        {/* Lower 2/3: three equal columns */}
        <div className={`${styles.cases} reveal`}>
          {t.cases.map((c) => (
            <article key={c.title} className={styles.case}>
              <h3 className={styles.caseTitle}>
                {c.title} • {c.sub}
              </h3>
              <p className={styles.caseBody}>{c.body}</p>
              <div className={styles.resultLabel}>{t.resultLabel}</div>
              <p className={styles.resultBody}>{c.result}</p>
            </article>
          ))}
        </div>
      </div>

      {/* <span className={styles.pageNum} aria-hidden="true">09</span> */}
    </section>
  );
}
