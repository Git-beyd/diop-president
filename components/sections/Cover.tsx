'use client';

import Image from 'next/image';
import { meta } from '@/content/meta';
import { ui } from '@/content/ui';
import { useLocale } from '@/components/LanguageProvider';
import { useSupportModal } from '@/components/SupportModal';
import { useVideoModal } from '@/components/VideoModal';
import { track } from '@/lib/analytics';
import TotemPattern from '@/components/ui/TotemPattern';
import { coverContent } from './Cover.content';
import styles from './Cover.module.css';

export default function Cover() {
  const { locale } = useLocale();
  const t = ui[locale];
  const c = coverContent[locale];
  const { openModal } = useSupportModal();
  const { openVideo } = useVideoModal();

  return (
    <section id="cover" className={styles.cover}>
      <TotemPattern tone="vanilla" opacity={0.05} size={120} />
      <span className={styles.spot} aria-hidden="true" />

      <div className={styles.stage}>
        {/* Portrait — centred, bleeds to bottom edge */}
        <div className={`${styles.visual} reveal d2`}>
          <Image
            src="/images/cover-portrait.png"
            alt={c.portraitAlt}
            width={1200}
            height={1600}
            priority
            sizes="(max-width: 960px) 72vw, 40vw"
          />
        </div>

        {/* Title — top-left, dominant, stacked */}
        <h1 className={`${styles.name} reveal`}>
          <span>Yakhya</span>
          <span>Diop</span>
        </h1>

        {/* Top-right cluster: stat + totem wordmark */}
        <div className={`${styles.topRight} reveal d1`}>
          <div className={styles.stat}>
            <b>{meta.federationsSupported}</b>
            <span>{c.statLabel}</span>
          </div>
          <div className={styles.wordmark}>
            <span className={styles.totem} aria-hidden="true" />
            <small>Yakhya Diop</small>
          </div>
        </div>

        {/* Slogan — right of portrait, mid-height */}
        <p className={`${styles.quote} reveal d3`}>
          <span className="qm" aria-hidden="true">
            &rdquo;
          </span>
          {t.slogan}
        </p>

        {/* Bottom-left: kicker + mandate */}
        <div className={`${styles.bottomLeft} reveal d2`}>
          <div className={styles.kicker}>{t.office}</div>
          <div className={styles.mandate}>{meta.mandate}</div>
        </div>

        {/* CTAs — lower-left, above the kicker block */}
        <div className={`${styles.actions} reveal d3`}>
          <button type="button" className="btn-primary btn-lg" onClick={openModal}>
            {t.supportCandidacy} <span className="arrow">→</span>
          </button>
          <a
            className="btn-secondary btn-lg"
            href={meta.programmePdf[locale]}
            download
            onClick={() => track('programme_download')}
            style={{ color: 'var(--vanilla)' }}
          >
            {t.downloadProgramme}
          </a>
          <button type="button" className={styles.playLink} onClick={openVideo}>
            <span className={styles.playLinkIcon} aria-hidden="true" />
            {t.video.watch}
          </button>
        </div>

        {/* WAKO logo — bottom-right on white card */}
        <span className={`${styles.wako} reveal d1`} aria-hidden="true">
          <Image
            src="/brand/wako-logo.png"
            alt="WAKO Kickboxing"
            width={190}
            height={108}
            priority
          />
        </span>
      </div>
    </section>
  );
}
