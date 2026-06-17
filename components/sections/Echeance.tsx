import Image from 'next/image';
import Section from '@/components/layout/Section';
import AccentPanel from '@/components/ui/AccentPanel';

const DATES = [
  { m: 'Avril 2026', t: 'Reconnaissance provisoire du CIO (Tokyo). Le kickboxing entre dans la famille olympique.' },
  { m: 'Mai 2026', t: 'Reconnaissance pleine et entière par la 138e Session du CIO à Tokyo.' },
  { m: 'Juin 2026', t: 'Discipline officielle des World Games et des World Combat Games. Sept disciplines codifiées, tatami et ring.' },
];

export default function Echeance() {
  return (
    <Section
      id="echeance"
      num="17"
      title="Échéance électorale"
      lede="Cap sur le 24 juin 2026, Yaoundé."
    >
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="reveal">
          <div className="timeline" style={{ marginBottom: '1.6rem' }}>
            {DATES.map((d) => (
              <div className="timeline-item" key={d.m}>
                <span className="timeline-year" style={{ fontSize: '1.5rem', minWidth: '5.5rem' }}>{d.m}</span>
                <span className="timeline-text">{d.t}</span>
              </div>
            ))}
          </div>
          <AccentPanel tone="carbon" title="L’appui de l’État sénégalais">
            <p>
              Présidence, Primature, ministères des Sports et des Affaires étrangères et le CNOSS
              saisis officiellement.
            </p>
          </AccentPanel>
        </div>
        <div className="portrait reveal d2" style={{ background: 'transparent' }}>
          <Image
            src="/images/echeance-collage.jpg"
            alt="Moments de la campagne : podiums, équipe du Sénégal, soutiens officiels"
            width={1500}
            height={1369}
            sizes="(max-width: 960px) 90vw, 45vw"
            style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius)' }}
          />
        </div>
      </div>
    </Section>
  );
}
