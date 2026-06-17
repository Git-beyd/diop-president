import Section from '@/components/layout/Section';
import BarChart from '@/components/ui/BarChart';
import AccentPanel from '@/components/ui/AccentPanel';
import { mobileMoney, mobileMoneyMax } from '@/content/charts';

const GSMA = [
  { fig: '1 105 Mds $', text: 'de transactions traitées en Afrique en 2024, en hausse de 15 % sur un an.' },
  { fig: '81,8 Mds', text: 'd’opérations sur 108,4 milliards dans le monde : près de 3 transactions mondiales sur 4.' },
  { fig: '+190 Mds $', text: 'de PIB additionnel généré par le mobile money en Afrique subsaharienne (2023).' },
];

export default function MomentMobile() {
  return (
    <Section
      id="moment-mobile"
      num="07"
      title="Le moment africain"
      lede="Mobile money : l’infrastructure de financement existe déjà."
    >
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <BarChart
          data={mobileMoney}
          max={mobileMoneyMax}
          orientation="h"
          title="Part de l’Afrique dans le mobile money mondial (2024)"
          source="Sources : GSMA, State of the Industry Report on Mobile Money 2025 (données 2024)"
        />
        <div className="stack reveal d2" style={{ gap: '1.2rem' }}>
          <AccentPanel tone="cinnamon" title="Ce que disent les données GSMA">
            <div className="stack" style={{ gap: '1rem' }}>
              {GSMA.map((g) => (
                <div key={g.fig} style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.9rem', alignItems: 'baseline' }}>
                  <span className="display tabnum" style={{ fontSize: '1.7rem', color: 'var(--white)' }}>{g.fig}</span>
                  <span style={{ fontSize: '0.88rem', lineHeight: 1.4 }}>{g.text}</span>
                </div>
              ))}
            </div>
          </AccentPanel>
          <AccentPanel tone="carbon" title="Implication directe">
            <p>La licence sportive digitale payée par mobile money est immédiatement déployable dans les 54 pays.</p>
          </AccentPanel>
        </div>
      </div>
    </Section>
  );
}
