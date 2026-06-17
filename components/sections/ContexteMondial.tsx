import Section from '@/components/layout/Section';
import BarChart from '@/components/ui/BarChart';
import Timeline from '@/components/ui/Timeline';
import { fed135, fed135Max, wakoTimeline } from '@/content/charts';

export default function ContexteMondial() {
  return (
    <Section
      id="contexte"
      num="05"
      title="Contexte mondial"
      lede="WAKO — World Association of Kickboxing Organizations (Association Mondiale des Organisations de Kickboxing) — fédère 135 fédérations nationales en 2025. L’Afrique pèse déjà autant que les Amériques."
    >
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <BarChart
          data={fed135}
          max={fed135Max}
          orientation="v"
          greyBase
          title="Répartition des 135 fédérations nationales de WAKO (2025)"
          source="Sources : wako.sport · CIO, 138e Session (Tokyo, 2021) · IWGA · OCA"
        />
        <Timeline items={wakoTimeline} />
      </div>
    </Section>
  );
}
