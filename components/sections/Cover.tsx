import Image from 'next/image';
import { meta } from '@/content/meta';
import TotemPattern from '@/components/ui/TotemPattern';

export default function Cover() {
  return (
    <section id="cover" className="cover">
      <TotemPattern tone="vanilla" opacity={0.05} size={120} />
      <span className="cover-spot" aria-hidden="true" />

      <div className="cover-logos">
        <span className="cover-totem" aria-hidden="true" />
        <div className="cover-badge">
          <b>{meta.federationsSupported}</b>
          <span>Fédérations africaines soutenues</span>
        </div>
      </div>

      <div className="cover-inner">
        <div className="cover-copy reveal">
          <div className="cover-kicker">
            Candidature à la présidence — Confédération Africaine de Kickboxing · WAKO Africa
          </div>
          <h1 className="cover-name">Yakhya Diop</h1>
          <p className="cover-quote">
            <span className="qm" aria-hidden="true">&rdquo;</span>
            {meta.slogan}
          </p>
          <div className="cover-mandate">{meta.mandate}</div>
          <div className="cover-actions">
            <a className="btn-primary btn-lg" href={meta.mailto}>
              Soutenir la candidature <span className="arrow">→</span>
            </a>
            <a className="btn-secondary btn-lg" href="#programme-piliers" style={{ color: 'var(--vanilla)' }}>
              Découvrir le programme
            </a>
          </div>
        </div>

        <div className="cover-visual reveal d2">
          <Image
            src="/images/cover-portrait.png"
            alt="Yakhya Diop, candidat à la présidence de WAKO Africa"
            width={1200}
            height={1600}
            priority
            sizes="(max-width: 960px) 60vw, 38vw"
          />
        </div>
      </div>

      <span className="cover-wako" aria-hidden="true">
        <Image src="/brand/wako-logo.png" alt="WAKO Kickboxing" width={190} height={108} priority />
      </span>

      <a className="cover-scroll" href="#introduction">Défiler ↓</a>
    </section>
  );
}
