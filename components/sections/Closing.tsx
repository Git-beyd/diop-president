import Image from 'next/image';
import { meta } from '@/content/meta';
import TotemPattern from '@/components/ui/TotemPattern';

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
  return (
    <section id="soutenir" className="section closing">
      <TotemPattern tone="cinnamon" opacity={0.05} size={120} />
      <div className="section-inner">
        <div className="closing-inner">
          <div className="reveal">
            <h2 className="closing-name">Yakhya Diop</h2>
            <p className="closing-support">{meta.closing}</p>
            <a className="btn-primary btn-lg" href={meta.mailto} style={{ marginTop: '1.4rem' }}>
              Soutenir la candidature <span className="arrow">→</span>
            </a>
          </div>

          <div className="closing-visual reveal d2">
            <Image
              src="/images/portrait-01.jpg"
              alt="Yakhya Diop en costume"
              width={1275}
              height={1700}
              sizes="(max-width: 960px) 70vw, 30vw"
              style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius)' }}
            />
          </div>

          <div className="reveal d3">
            <p className="closing-lead">L’Afrique du kickboxing choisira son heure.</p>
            <p className="closing-body">
              Une candidature de service, des indicateurs publics, une reddition de comptes
              trimestrielle. Développer les cinquante-quatre fédérations. Élever notre sport au rang
              que l’Afrique mérite.
            </p>
            <p className="closing-date">Le {meta.electionDate}, à {meta.electionPlace}.</p>
          </div>
        </div>

        <div className="closing-foot">
          <span className="display tabnum" style={{ fontSize: '2.2rem', color: 'var(--cinnamon)' }}>
            {meta.federationsSupported}
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--ink-soft)' }}>fédérations africaines soutenues</span>
          <a href={meta.siteUrl} style={{ marginLeft: 'auto' }}>{meta.site}</a>
          <div className="social-row">
            <a href={meta.social.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">{ICONS.instagram}</a>
            <a href={meta.social.x} aria-label="X" target="_blank" rel="noopener noreferrer">{ICONS.x}</a>
            <a href={meta.social.tiktok} aria-label="TikTok" target="_blank" rel="noopener noreferrer">{ICONS.tiktok}</a>
            <a href={meta.social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">{ICONS.facebook}</a>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{meta.social.handle}</span>
        </div>
      </div>
    </section>
  );
}
