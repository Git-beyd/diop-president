import Section from '@/components/layout/Section';
import PillarRow from '@/components/ui/PillarRow';
import QuoteBox from '@/components/ui/QuoteBox';

const PILLARS = [
  {
    roman: 'I', title: 'Souveraineté institutionnelle',
    text: 'Compte bancaire, auditeur indépendant, comptes publiés, comités statutaires actifs. Une confédération qui inspire confiance aux États et aux sponsors.',
  },
  {
    roman: 'II', title: 'Développement des 54',
    text: 'Chaque fédération équipée, formée et digitalisée selon son palier : Fondations, Croissance, Excellence. Aucun pays laissé au bord du tatami.',
  },
  {
    roman: 'III', title: 'Performance continentale',
    text: 'Team WAKO Africa, quotas doublés auprès de WAKO International, podiums mondiaux en hausse de 50 %, jeunesse et femmes au centre.',
  },
];

export default function ProgrammePiliers() {
  return (
    <Section id="programme-piliers" num="12" title="Programme 2026-2030" lede="Vision 2030 : trois piliers, une promesse.">
      <div style={{ marginBottom: 'clamp(2rem, 4vh, 3rem)', maxWidth: '40rem' }}>
        <QuoteBox className="reveal" quote="Une présidence qui sert. Rien d’autre." />
      </div>
      <PillarRow pillars={PILLARS} />
    </Section>
  );
}
