"use client";

import TotemPattern from "@/components/ui/TotemPattern";
import { useLocale } from "@/components/LanguageProvider";
import { introContent } from "./Introduction.content";
import styles from "./Introduction.module.css";

export default function Introduction() {
  const { locale } = useLocale();
  const t = introContent[locale];

  return (
    <section
      id="introduction"
      className={`section section--walnut ${styles.intro}`}
    >
      {/* Faint totem texture confined to the right zone */}
      <div className={styles.totemZone} aria-hidden="true">
        <TotemPattern tone="vanilla" opacity={0.1} size={104} />
      </div>

      {/* <span className={styles.pageNum} aria-hidden="true">
        03
      </span> */}

      <div className={styles.grid}>
        {/* LEFT COLUMN — title, body, recommandations */}
        <div className={`${styles.left} reveal`}>
          <h2 className={styles.title}>{t.title}</h2>

          <div className={styles.body}>
            {t.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className={styles.recoBox}>
            <div className={styles.recoTitle}>{t.recoTitle}</div>
            <p>{t.recoText}</p>
          </div>
        </div>

        {/* RIGHT COLUMN — pull-line over the totem + far-right stacked stats */}
        <div className={`${styles.right} reveal d2`}>
          <p className={styles.pullLine}>{t.pullLine}</p>

          <div className={styles.stats}>
            {t.stats.map((s) => (
              <div className={styles.stat} key={s.label}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
