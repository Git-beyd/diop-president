import Section from '@/components/layout/Section';
import { CardRow, Card } from '@/components/ui/CardRow';
import AccentPanel from '@/components/ui/AccentPanel';

const CASES = [
  {
    title: 'Judo', sub: 'Fédération Internationale (IJF)',
    body: 'Programmes de développement massifs sur le continent : tatamis et équipements offerts, formation d’entraîneurs, prise en charge des déplacements vers les grands rendez-vous.',
    result: 'Des fédérations africaines structurées, des médailles olympiques africaines et un circuit mondial qui fait étape en Afrique.',
  },
  {
    title: 'Taekwondo', sub: 'World Taekwondo',
    body: 'Académies de formation, soutien aux fédérations émergentes, quotas olympiques accessibles. Un investissement patient dans la base africaine.',
    result: 'L’or olympique de Cheick Cissé (Côte d’Ivoire, Rio 2016), premier titre olympique ivoirien, et des podiums africains réguliers.',
  },
  {
    title: 'Basketball', sub: 'NBA Africa / BAL',
    body: 'La NBA a créé la Basketball Africa League : ligue professionnelle continentale, diffusion mondiale, sponsors premium, gouvernance dédiée.',
    result: 'La preuve que les propriétés sportives africaines attirent les capitaux mondiaux quand elles sont gouvernées sérieusement.',
  },
];

export default function EtudesDeCas() {
  return (
    <Section
      id="etudes-cas"
      num="09"
      title="Études de cas"
      lede="Trois modèles prouvent que la méthode fonctionne."
    >
      <div style={{ marginLeft: 'auto', maxWidth: '34rem', marginBottom: 'clamp(1.6rem, 3vh, 2.4rem)' }}>
        <AccentPanel tone="cinnamon" title="La règle d’or commune" className="reveal">
          <p>Les fédérations qui prospèrent investissent dans leurs membres avant de leur demander des ressources.</p>
        </AccentPanel>
      </div>
      <CardRow>
        {CASES.map((c) => (
          <Card key={c.title} title={c.title} sub={c.sub}>
            <p>{c.body}</p>
            <div className="result-label">Résultat</div>
            <p>{c.result}</p>
          </Card>
        ))}
      </CardRow>
    </Section>
  );
}
