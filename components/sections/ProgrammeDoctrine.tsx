import Section from '@/components/layout/Section';
import { CardRow, Card } from '@/components/ui/CardRow';
import AccentPanel from '@/components/ui/AccentPanel';

const PARTS = [
  {
    title: 'Partie 1 : Fondations', sub: 'Exister, répertorier, compétir',
    items: [
      'Kit d’existence : statuts, reconnaissance ministérielle, affiliation WAKO.',
      'Kit fédération offert (5 000 € à 10 000 € par fédération : tatamis, gants, paos).',
      'Un entraîneur certifié et un arbitre formé dès l’an 1 par fédération.',
      'Site web, logo et licences digitales offerts.',
    ],
  },
  {
    title: 'Partie 2 : Croissance', sub: 'Structurer, former, rayonner',
    items: [
      'Championnat national annuel soutenu par la confédération.',
      'Écoles d’arbitres et d’entraîneurs dans chaque zone.',
      'Conventions d’État : sport scolaire, police, armée.',
      'Programmes féminins avec objectifs chiffrés.',
    ],
  },
  {
    title: 'Partie 3 : Excellence', sub: 'Gagner pour l’Afrique',
    items: [
      'Team WAKO Africa : bourses, camps, préparation mondiale.',
      'Organisation tournante des événements continentaux.',
      'Programme diaspora : les champions reviennent former.',
      'Préparation World Games et échéances olympiques.',
    ],
  },
];

export default function ProgrammeDoctrine() {
  return (
    <Section
      id="programme-doctrine"
      num="14"
      title="Programme 2026-2030"
      lede="La doctrine des 54 : un palier par fédération, un plan par pays."
    >
      <div style={{ maxWidth: '46rem', marginBottom: 'clamp(1.6rem, 3vh, 2.2rem)' }}>
        <AccentPanel tone="cinnamon" title="Transversal aux trois paliers" className="reveal">
          <p>
            Plateforme digitale continentale (licences, compétitions, paiements mobile money) et
            reddition de comptes trimestrielle.
          </p>
        </AccentPanel>
      </div>
      <CardRow>
        {PARTS.map((p) => (
          <Card key={p.title} title={p.title} sub={p.sub}>
            <ul>
              {p.items.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          </Card>
        ))}
      </CardRow>
    </Section>
  );
}
