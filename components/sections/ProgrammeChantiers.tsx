import Section from '@/components/layout/Section';
import NumberedList from '@/components/ui/NumberedList';
import AccentPanel from '@/components/ui/AccentPanel';

const CHANTIERS = [
  { n: '01', title: 'Souveraineté financière', desc: 'Compte actif à J+90 · audit public dès 2026.' },
  { n: '02', title: 'Déverrouillage de l’Article 32', desc: '100 % des fédérations facturées à J+60.' },
  { n: '03', title: 'Bouclier digital des fédérations', desc: '30 fédérations équipées à 18 mois.' },
  { n: '04', title: 'Équité avec WAKO International', desc: 'Quota d’athlètes doublé d’ici 2027.' },
  { n: '05', title: 'Structuration des quatre zones', desc: '4 présidents de zone élus à 12 mois.' },
  { n: '06', title: 'Team WAKO Africa', desc: 'Premier camp continental en fin 2026.' },
  { n: '07', title: 'Gouvernance transparente', desc: 'Décisions publiées sous 15 jours.' },
  { n: '08', title: 'Diplomatie continentale', desc: 'Accord-cadre UA ou ACNOA d’ici 2027.' },
  { n: '09', title: 'Plateforme digitale panafricaine', desc: '80 % des fédérations connectées à 24 mois.' },
  { n: '10', title: 'Jeunesse et femmes', desc: '40 % de pratiquantes en 2029.' },
];

export default function ProgrammeChantiers() {
  return (
    <Section
      id="programme-chantiers"
      variant="alt"
      num="13"
      title="Programme 2026-2030"
      lede="Dix chantiers, dix indicateurs publics."
    >
      <NumberedList items={CHANTIERS} columns={3} />
      <div style={{ marginTop: 'clamp(1.8rem, 4vh, 2.6rem)' }}>
        <AccentPanel tone="carbon" title="Méthode de redevabilité" className="reveal">
          <p>
            Publication trimestrielle de l’avancement des dix chantiers. Chaque indicateur est tenu,
            ou son retard est expliqué publiquement.
          </p>
        </AccentPanel>
      </div>
    </Section>
  );
}
