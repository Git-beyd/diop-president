import Section from '@/components/layout/Section';
import BarChart from '@/components/ui/BarChart';
import { resources, resourcesMax } from '@/content/charts';

const SOURCES = [
  {
    h: 'Licences digitales',
    p: 'Un euro par licencié et par an. Cent mille licenciés changent le destin d’une confédération. L’infrastructure de paiement existe déjà dans toutes les poches africaines.',
  },
  {
    h: 'Partenariats privés',
    p: 'Télécoms, banques, assurances, équipementiers : ces marques investissent massivement dans le sport africain et recherchent des interlocuteurs gouvernés et audités.',
  },
  {
    h: 'Programmes internationaux',
    p: 'Différents fonds de développement du sport et du mouvement olympique, aujourd’hui sous-mobilisés par l’Afrique, demain négociés et captés.',
  },
  {
    h: 'Conventions d’États',
    p: 'Le sport de combat structuré sert les politiques publiques de jeunesse, de santé et de sécurité. Ce dossier se présente, chiffres à l’appui, aux ministères.',
  },
];

export default function ProgrammeModele() {
  return (
    <Section
      id="programme-modele"
      variant="alt"
      num="15"
      title="Programme 2026-2030"
      lede="Quatre sources de financement, dans l’ordre."
    >
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <BarChart
          data={resources}
          max={resourcesMax}
          orientation="h"
          title="Structure cible des ressources à l’horizon 2029 (%)"
          source="Sources : GSMA 2025 (infrastructure de paiement) · pratiques comparées IJF, World Taekwondo, BAL"
        />
        <div className="stack reveal d2" style={{ gap: '1.3rem' }}>
          {SOURCES.map((s) => (
            <div key={s.h}>
              <h3 className="display" style={{ color: 'var(--cinnamon)', fontSize: '1.2rem', marginBottom: '0.3rem' }}>
                {s.h}
              </h3>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.5, color: 'var(--ink-soft)' }}>{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
