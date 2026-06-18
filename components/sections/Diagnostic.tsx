'use client';

import Image from 'next/image';
import Section from '@/components/layout/Section';
import { useLocale } from '@/components/LanguageProvider';
import { diagnosticContent } from './Diagnostic.content';
import styles from './Diagnostic.module.css';

export default function Diagnostic() {
  const { locale } = useLocale();
  const t = diagnosticContent[locale];

  return (
    <Section id="diagnostic" variant="white" num="08" className={styles.section}>
      <div className={styles.grid}>
        {/* LEFT — title + three text blocks */}
        <div className={`${styles.left} reveal`}>
          <header className={styles.head}>
            <h2 className={styles.title}>
              {t.titleLine1}
              <br />
              {t.titleLine2}
            </h2>
            <p className={styles.sub}>{t.sub}</p>
          </header>

          <div className={styles.lead}>
            <h3 className={styles.blockTitle}>{t.lead.h}</h3>
            <p className={styles.blockText}>{t.lead.p}</p>
          </div>

          <div className={styles.pair}>
            {t.pair.map((b) => (
              <div key={b.h} className={styles.block}>
                <h3 className={styles.blockTitle}>{b.h}</h3>
                <p className={styles.blockText}>{b.p}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Africa flag-map, full height, bleeds to the edge */}
        <div className={`${styles.right} reveal d2`}>
          <Image
            src="/images/diagnostic-africa-map.png"
            alt={t.mapAlt}
            width={1615}
            height={1700}
            sizes="(max-width: 960px) 80vw, 50vw"
            className={styles.map}
            priority={false}
          />
        </div>
      </div>
    </Section>
  );
}
