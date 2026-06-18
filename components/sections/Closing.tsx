'use client';

import Image from 'next/image';
import { meta } from '@/content/meta';
import { ui } from '@/content/ui';
import { useLocale } from '@/components/LanguageProvider';
import { useSupportModal } from '@/components/SupportModal';
import TotemPattern from '@/components/ui/TotemPattern';
import { closingContent } from './Closing.content';
import styles from './Closing.module.css';

const ICONS: Record<string, JSX.Element> = {
  instagram: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M3 3l7.6 9.6L3.6 21H6l5.3-6.3L16 21h5l-7.9-10L20 3h-2.5l-4.7 5.6L8 3H3z" fill="currentColor" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
      <path d="M14 3v10.6a3.1 3.1 0 11-2.3-3v-3.1A6.1 6.1 0 1017 13.7V8.7a6.8 6.8 0 003.6 1.1V6.7A3.7 3.7 0 0117 3h-3z" fill="currentColor" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
      <path d="M14 9V7c0-1 .5-1.6 1.6-1.6H17V2h-2.5C12 2 11 3.6 11 6v3H8.6v3H11v9h3v-9h2.2l.3-3H14z" fill="currentColor" />
    </svg>
  ),
};

export default function Closing() {
  const { locale } = useLocale();
  const t = ui[locale];
  const c = closingContent[locale];
  const { openModal } = useSupportModal();

  const electionDate = locale === 'fr' ? meta.electionDate : meta.electionDateEn;
  const dateLine = c.dateLine
    .replace('{date}', electionDate)
    .replace('{place}', meta.electionPlace);

  return (
    <section id="closing" className={`section section--alt ${styles.closing}`}>
      <TotemPattern tone="cinnamon" opacity={0.05} size={120} />

      <div className={styles.stage}>
        {/* ── Left: huge stacked name + support line ───────────── */}
        <h2 className={styles.name}>
          <span>Yakhya</span>
          <span>Diop</span>
        </h2>
        <p className={styles.support}>{t.closing}</p>

        {/* ── Center: portrait, navy suit, bleeds full-height ──── */}
        <div className={styles.portrait}>
          <Image
            src="/images/portrait-01.jpg"
            alt={c.portraitAlt}
            width={1275}
            height={1700}
            sizes="(max-width: 960px) 80vw, 42vw"
            priority={false}
          />
        </div>

        {/* ── Top-right cluster: totem wordmark ────────────────── */}
        <div className={styles.wordmark} aria-hidden="true">
          <span className={styles.totem} />
          <small>Yakhya Diop</small>
        </div>

        {/* ── Right: lead + body + election date ───────────────── */}
        <div className={styles.copy}>
          <p className={styles.lead}>{c.lead}</p>
          <p className={styles.body}>{c.body}</p>
          <p className={styles.date}>{dateLine}</p>
        </div>

        {/* ── Right lower: +25 stat ────────────────────────────── */}
        <div className={styles.stat}>
          <b className="tabnum">{meta.federationsSupported}</b>
          <span>
            {c.statLabel[0]}
            <br />
            {c.statLabel[1]}
          </span>
        </div>

        {/* ── Bottom-right: WAKO logo card ─────────────────────── */}
        <div className={styles.wako}>
          <Image src="/brand/wako-logo.png" alt="WAKO Kickboxing" width={336} height={130} />
        </div>

        {/* ── Footer: site URL + socials ───────────────────────── */}
        <div className={styles.foot}>
          <a className={styles.site} href={meta.siteUrl} target="_blank" rel="noopener noreferrer">
            {meta.site}
          </a>
          <div className={styles.socials}>
            <a href={meta.social.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">{ICONS.instagram}</a>
            <a href={meta.social.x} aria-label="X" target="_blank" rel="noopener noreferrer">{ICONS.x}</a>
            <a href={meta.social.tiktok} aria-label="TikTok" target="_blank" rel="noopener noreferrer">{ICONS.tiktok}</a>
            <a href={meta.social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">{ICONS.facebook}</a>
            <span className={styles.handle}>{meta.social.handle}</span>
          </div>
        </div>

        {/* ── Mobile-only CTA (out of flow on desktop) ─────────── */}
        <button
          type="button"
          className={`btn-primary btn-lg ${styles.cta}`}
          onClick={openModal}
        >
          {t.supportCandidacy} <span className="arrow">→</span>
        </button>
      </div>
    </section>
  );
}
