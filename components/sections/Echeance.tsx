'use client';

import Image from 'next/image';
import { useLocale } from '@/components/LanguageProvider';
import { echeanceContent } from './Echeance.content';
import styles from './Echeance.module.css';

export default function Echeance() {
  const { locale } = useLocale();
  const t = echeanceContent[locale];

  return (
    <section id="echeance" className={`section ${styles.section}`}>
      <div className={styles.inner}>
        {/* Header — top-left, dominant Bebas title + thin sub-line */}
        <header className={`reveal ${styles.head}`}>
          <h2 className={styles.title}>{t.title}</h2>
          <p className={styles.lede}>{t.lede}</p>
        </header>

        {/* LEFT: three date rows */}
        <div className={`reveal d1 ${styles.dates}`}>
          {t.dates.map((d) => (
            <div className={styles.row} key={d.m}>
              <span className={styles.month}>{d.m}</span>
              <ul className={styles.detail}>
                {d.items.map((it) => (
                  <li className={styles.item} key={it}>
                    <span className={styles.bullet} aria-hidden="true" />
                    <p className={styles.text}>{it}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* RIGHT: photo collage fills the right half, bleeds toward top-right.
            Carbon "appui" box overlaps its lower-left corner. */}
        <div className={`reveal d2 ${styles.collage}`}>
          <Image
            src="/images/echeance-collage.jpg"
            alt={t.imageAlt}
            width={1500}
            height={1369}
            sizes="(max-width: 960px) 92vw, 50vw"
            className={styles.collageImg}
          />

          {/* Carbon box — overlaps the lower-left of the collage */}
          <div className={`reveal d3 ${styles.appui}`}>
            <div className={styles.appuiTitle}>{t.appuiTitle}</div>
            <p className={styles.appuiText}>{t.appuiText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
