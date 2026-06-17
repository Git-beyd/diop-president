import Section from '@/components/layout/Section';
import QuoteBox from '@/components/ui/QuoteBox';
import StatGrid from '@/components/ui/StatGrid';

export default function MomentDemographie() {
  return (
    <Section
      id="moment-demographie"
      variant="alt"
      num="06"
      title="Le moment africain"
      lede="Le siècle démographique africain rencontre l’année olympique africaine."
    >
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="reveal">
          <h3 className="display" style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.8rem)', marginBottom: '0.9rem' }}>
            Dakar 2026 · premier événement olympique en Afrique
          </h3>
          <div className="prose">
            <p>
              Jeux Olympiques de la Jeunesse, du 31 octobre au 13 novembre 2026. Près de 2 700
              athlètes, 206 comités nationaux olympiques, 35 sports avec une parité totale. Le
              mouvement olympique mondial regarde l’Afrique. Et son sommet est désormais africain.
            </p>
          </div>
        </div>
        <QuoteBox
          className="reveal d2"
          quote="Je suis fière de voir le continent africain accueillir ces Jeux. Le Sénégal incarne la détermination, l’hospitalité et l’esprit de jeunesse de toute l’Afrique."
          name="Kirsty Coventry"
          role="Présidente du CIO, première dirigeante africaine de l’olympisme"
        />
      </div>

      <div style={{ marginTop: 'clamp(2rem, 5vh, 3.4rem)' }}>
        <StatGrid
          columns={3}
          stats={[
            { value: '19', num: 19, label: 'âge médian du continent' },
            { value: '2,5 Mds', label: 'd’Africains à l’horizon 2050' },
            { value: '+60 %', prefix: '+', num: 60, suffix: ' %', label: 'moins de 25 ans pour 60 % du continent', color: 'brandy' },
          ]}
        />
      </div>
      <p className="section-source">
        Sources : Nations Unies, World Population Prospects · Comité d’organisation Dakar 2026 · ANOCA (2025)
      </p>
    </Section>
  );
}
