const VOWS: { head: string; rest: string }[] = [
  {
    head: 'Je ne prendrai aucune décision',
    rest: 'qui privilégie une fédération au détriment d\'une autre en raison de son vote lors de l\'élection.',
  },
  {
    head: 'Je ne solliciterai jamais',
    rest: 'de contrepartie personnelle, matérielle ou politique, en échange d\'un service rendu à une fédération.',
  },
  {
    head: 'Je ne signerai aucun accord',
    rest: 'de partenariat sans qu\'il soit présenté préalablement au Conseil d\'Administration et publié ensuite.',
  },
  {
    head: 'Je ne m\'auto-désignerai',
    rest: 'dans aucune commission technique rémunérée de WAKO Africa.',
  },
  {
    head: 'Je ne détournerai aucune ressource',
    rest: 'de la confédération vers des entités personnelles ou amicales.',
  },
  {
    head: 'Je ne confondrai jamais',
    rest: 'les ressources de ma fédération nationale avec celles de WAKO Africa.',
  },
  {
    head: 'Je ne tiendrai jamais',
    rest: 'de propos publics hostiles, discriminatoires ou insultants à l\'égard d\'une autre fédération, d\'un dirigeant, d\'un arbitre, d\'un athlète.',
  },
  {
    head: 'Je ne laisserai jamais',
    rest: 'une décision statutaire importante être prise sans consultation préalable des Zones concernées.',
  },
  {
    head: 'Je ne chercherai pas',
    rest: 'à modifier les Statuts de WAKO Africa dans un sens qui renforcerait mes propres pouvoirs ou ceux de mon entourage.',
  },
  {
    head: 'Je ne me représenterai pas',
    rest: 'au-delà des limites statutaires prévues, et je m\'engage à préparer ma succession.',
  },
];

export default function Charte() {
  return (
    <section className="section dark" id="charte">
      <div className="section-inner">
        <div className="section-head">
          <div className="section-kicker reveal">Charte éthique</div>
          <h2 className="section-title reveal d1">
            Ce que je m&apos;engage <em>à ne jamais faire.</em>
          </h2>
        </div>

        <div className="charte-inner">
          <div className="charte-intro">
            <p className="reveal">
              Un programme ne se résume pas à ce qu&apos;on promet de faire. Il
              se mesure aussi à ce qu&apos;on s&apos;interdit. Voici dix
              engagements publics sur ma conduite, dont chaque fédération
              pourra me demander compte.
            </p>
          </div>

          <ol className="charte-list">
            {VOWS.map((v, i) => (
              <li key={i} className="reveal">
                <span>
                  <strong>{v.head}</strong>
                  {v.rest}
                </span>
              </li>
            ))}
          </ol>

          <div className="charte-seal reveal">
            <em>« Une présidence qui sert. Rien d&apos;autre. »</em>
          </div>
        </div>
      </div>
    </section>
  );
}
