import Image from 'next/image';
import Section from '@/components/layout/Section';

const BLOCKS = [
  {
    h: 'Le précédent interne',
    p: 'L’Afrique compte déjà autant de membres WAKO que les Amériques. La dynamique de cette dernière décennie prouve que l’affiliation s’accélère quand elle est accompagnée.',
  },
  {
    h: 'Le coût d’entrée',
    p: 'Équiper un club, une fédération, revient à moins de 3 000 euros : tatamis, gants, paos. Aucun sport olympique n’offre un meilleur ratio entre coût d’implantation et potentiel de médailles.',
  },
  {
    h: 'L’objectif de mandat',
    p: 'Porter l’Afrique à 54 fédérations affiliées d’ici 2030 et faire du continent le premier bloc sportif de WAKO.',
  },
];

export default function Diagnostic() {
  return (
    <Section
      id="diagnostic"
      variant="alt"
      num="08"
      title="Diagnostic WAKO Africa"
      lede="L’Afrique : le plus grand gisement du kickboxing mondial."
    >
      <div className="grid-2" style={{ alignItems: 'center' }}>
        <div className="reveal">
          {BLOCKS.map((b) => (
            <div key={b.h} style={{ marginBottom: '1.7rem' }}>
              <h3 className="display" style={{ color: 'var(--brandy)', fontSize: '1.4rem', marginBottom: '0.4rem' }}>
                {b.h}
              </h3>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.55, color: 'var(--ink-soft)', maxWidth: '46ch' }}>{b.p}</p>
            </div>
          ))}
        </div>
        <div className="reveal d2">
          <Image
            src="/images/diagnostic-africa-map.png"
            alt="Carte de l’Afrique composée des drapeaux des 54 pays"
            width={1615}
            height={1700}
            sizes="(max-width: 960px) 80vw, 45vw"
            style={{ width: '100%', height: 'auto' }}
          />
        </div>
      </div>
    </Section>
  );
}
