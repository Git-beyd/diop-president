import Section from '@/components/layout/Section';
import SwotGrid from '@/components/ui/SwotGrid';

export default function Swot() {
  return (
    <Section id="swot" variant="alt" num="10" title="Analyse SWOT">
      <SwotGrid
        force={{
          title: 'Force',
          items: [
            'Président de fédération en exercice, reconnu par WAKO.',
            'Expertise unique : cybersécurité, paiements digitaux, audit (BCEAO, banques).',
            'Croissance continentale démontrée : +137 % de participation.',
          ],
        }}
        faiblesse={{
          title: 'Faiblesse',
          items: [
            'Confédération sans outils financiers opérationnels.',
            'Couverture limitée : beaucoup de pays non-affiliés.',
            'Deux cotisations payées en 2024 : base contributive étroite.',
            'Notoriété continentale du kickboxing encore inégale.',
          ],
        }}
        opportunites={{
          title: 'Opportunités',
          items: [
            'Beaucoup de fédérations à créer : premier gisement mondial du sport.',
            'Mobile money : 1,1 Md de comptes pour des licences digitales.',
            'Dakar 2026 et première présidence africaine du CIO.',
            'Diaspora de champions d’origine africaine à mobiliser.',
          ],
        }}
        menaces={{
          title: 'Menaces',
          items: [
            'Déséquilibre persistant avec WAKO International (quotas).',
            'Concurrence d’autres sports de combat sur les mêmes publics.',
          ],
        }}
      />
    </Section>
  );
}
