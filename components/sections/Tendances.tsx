import Section from '@/components/layout/Section';
import LineChart from '@/components/ui/LineChart';
import AccentPanel from '@/components/ui/AccentPanel';
import { participations, participationsX, federations, federationsX } from '@/content/charts';

export default function Tendances() {
  return (
    <Section
      id="tendances"
      num="11"
      title="Tendance & prévisions"
      lede="Trajectoires 2026-2030 : le scénario de mandat."
    >
      <div className="grid-2" style={{ alignItems: 'start', marginBottom: 'clamp(1.6rem, 3vh, 2.4rem)' }}>
        <LineChart
          series={participations}
          xLabels={participationsX}
          yMax={2000}
          yStep={400}
          title="Participations aux championnats d’Afrique"
        />
        <LineChart
          series={federations}
          xLabels={federationsX}
          yMax={100}
          yStep={20}
          title="Fédérations africaines affiliées à WAKO"
        />
      </div>
      <AccentPanel tone="cinnamon" title="Hypothèses de projection" className="reveal">
        <p>
          Déploiement du kit fédération (palier Fondations), licences digitales, quatre championnats
          de zone par an, programme diaspora. Objectif terminal : 54 fédérations actives et plus de
          1 500 athlètes en compétition continentale en 2028.
        </p>
      </AccentPanel>
    </Section>
  );
}
