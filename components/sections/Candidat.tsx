'use client';

import Image from "next/image";
import { useLocale } from '@/components/LanguageProvider';
import { candidatContent } from './Candidat.content';
import styles from "./Candidat.module.css";

export default function Candidat() {
  const { locale } = useLocale();
  const t = candidatContent[locale];

  return (
    <section id="candidat" className={`section ${styles.candidat}`}>
      {/* Portrait bleeds the full right edge, top-to-bottom */}
      <div className={styles.portrait}>
        <Image
          src="/images/portrait-02.jpg"
          alt={t.portraitAlt}
          fill
          sizes="(max-width: 960px) 100vw, 42vw"
          priority
        />
        <span className={styles.pageNum}>04</span>
      </div>

      <div className={styles.grid}>
        {/* Top row: title block (left) + references (center) */}
        <header className={styles.head}>
          <h2 className={styles.title}>{t.title}</h2>
          <p className={styles.lede}>{t.lede}</p>
        </header>

        <div className={styles.refs}>
          <h3 className={styles.refsLabel}>{t.refsLabel}</h3>
          <ul className={styles.refsList}>
            {t.refs.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        {/* Brandy band across the middle */}
        <div className={styles.band}>
          <span className={styles.bandName}>{t.bandName}</span>
          <span className={styles.bandDot} aria-hidden="true" />
          <span className={styles.bandTag}>{t.bandTag}</span>
        </div>

        {/* Dark PARCOURS band at the bottom */}
        <div className={styles.parcours}>
          <h3 className={styles.parcoursLabel}>{t.parcoursLabel}</h3>
          <div className={styles.bioGrid}>
            {t.bio.map((b) => (
              <div className={styles.bioItem} key={b.title}>
                <h4 className={styles.bioTitle}>{b.title}</h4>
                <p className={styles.bioBody}>{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
