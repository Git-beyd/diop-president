import Section from '@/components/layout/Section';
import TotemPattern from '@/components/ui/TotemPattern';
import StatGrid from '@/components/ui/StatGrid';
import AccentPanel from '@/components/ui/AccentPanel';

export default function Introduction() {
  return (
    <Section id="introduction" variant="walnut" num="03" title="Introduction">
      <TotemPattern tone="vanilla" opacity={0.06} size={120} />
      <div className="grid-2">
        <div className="reveal">
          <div className="prose" style={{ marginBottom: '1.6rem' }}>
            <p>
              Le kickboxing est pleinement reconnu par le CIO depuis 2021. Sa base africaine croît
              plus vite que partout ailleurs.
            </p>
            <p>
              Mais la confédération continentale reste sous-institutionnalisée : beaucoup de pays
              africains n&rsquo;ont pas encore de fédération affiliée, les instances manquent
              d&rsquo;outils financiers, et le continent demeure le plus grand gisement de croissance
              du kickboxing mondial.
            </p>
          </div>
          <AccentPanel tone="vanilla" title="Recommandations">
            <p>
              Confier le mandat 2026-2030 à une direction qui combine légitimité sportive, expertise
              des systèmes financiers digitaux et méthode de gouvernance auditable : développer les 54
              fédérations, digitaliser les licences, rééquilibrer la relation avec WAKO International.
            </p>
          </AccentPanel>
        </div>

        <div className="reveal d2">
          <p
            className="display"
            style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.2rem)', lineHeight: 1.04, marginBottom: '2rem', color: 'var(--vanilla)' }}
          >
            L&rsquo;Afrique est le prochain relais de croissance du kickboxing mondial.
          </p>
          <StatGrid
            columns={1}
            stats={[
              { value: '135', num: 135, label: 'Fédérations WAKO dans le monde' },
              { value: '2,5 Mds', label: 'd’Africains à l’horizon 2050' },
            ]}
          />
        </div>
      </div>
    </Section>
  );
}
