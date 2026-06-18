'use client';

import { useLocale } from '@/components/LanguageProvider';
import { programmeDoctrineContent } from './ProgrammeDoctrine.content';
import styles from './ProgrammeDoctrine.module.css';

export default function ProgrammeDoctrine() {
  const { locale } = useLocale();
  const t = programmeDoctrineContent[locale];

  return (
    <section id="programme-doctrine" className="section">
      <div className="section-inner">
        <div className={styles.wrap}>
          {/* Top band : title block top-left, cinnamon panel top-right */}
          <div className={`${styles.top} reveal`}>
            <header className={styles.head}>
              <h2 className={styles.title}>{t.title}</h2>
              <p className={styles.lede}>{t.lede}</p>
            </header>

            <aside className={styles.panel}>
              <p className={styles.panelTitle}>{t.panelTitle}</p>
              <p className={styles.panelBody}>{t.panelBody}</p>
            </aside>
          </div>

          {/* Three bordered cards across the lower area */}
          <div className={`${styles.cards} reveal`}>
            {t.parts.map((p) => (
              <article key={p.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{p.title}</h3>
                <div className={styles.cardSub}>{p.sub}</div>
                <ul className={styles.list}>
                  {p.items.map((it, i) => (
                    <li key={i}>{it}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
