import Section from '@/components/layout/Section';
import NumberedList from '@/components/ui/NumberedList';

const RECOS = [
  { n: '01', title: 'Restaurer l’éligibilité démocratique', desc: 'Facturation générale et résolution transitoire : toute fédération qui paie à réception redevient éligible.' },
  { n: '02', title: 'Digitaliser la base de suivi des athlètes', desc: 'Licences dans les 54 pays.' },
  { n: '03', title: 'Investir avant d’encaisser', desc: 'Kits clubs et formation offerts au palier Fondations. Fondement : précédents IJF (judo) et World Taekwondo, validés par les résultats olympiques africains.' },
  { n: '04', title: 'Rééquilibrer la relation avec WAKO International', desc: 'Doublement du quota d’athlètes par catégorie.' },
  { n: '05', title: 'Capitaliser sur l’année olympique africaine', desc: 'Adosser la confédération à la dynamique Dakar 2026 et à la première présidence africaine du CIO. Fondement : CIO, ANOCA 2025.' },
];

export default function Recommandations() {
  return (
    <Section
      id="recommandations"
      num="18"
      title="Recommandations"
      lede="Cinq recommandations étayées par les données."
    >
      <NumberedList items={RECOS} columns={3} />
    </Section>
  );
}
