import Counter from './Counter';

export default function Contexte() {
  return (
    <section className="section alt" id="contexte">
      <div className="section-inner">
        <div className="section-head">
          <div className="section-kicker reveal">Le contexte continental</div>
          <h2 className="section-title reveal d1">
            Le kickboxing africain est en croissance.{' '}
            <em>Sa confédération, fragile.</em>
          </h2>
          <p className="section-lede reveal d2">
            Un diagnostic sans complaisance des signaux — et des failles
            structurelles dont la prochaine présidence devra se saisir.
          </p>
        </div>

        <div className="contexte-numbers">
          <div className="cnum">
            <div className="cnum-label">Participants · 2024</div>
            <div className="cnum-big">
              <Counter to={571} />
            </div>
            <div className="cnum-desc">
              Athlètes aux Championnats d&apos;Afrique 2024 — record de
              participation.
            </div>
          </div>
          <div className="cnum">
            <div className="cnum-label">Nations engagées</div>
            <div className="cnum-big">
              <Counter to={15} />
            </div>
            <div className="cnum-desc">
              Pays africains représentés aux Championnats d&apos;Afrique 2024.
            </div>
          </div>
          <div className="cnum">
            <div className="cnum-label">Croissance biennale</div>
            <div className="cnum-big">
              +<Counter to={137} />
              <sup>%</sup>
            </div>
            <div className="cnum-desc">
              Hausse de la participation entre 2022 (241 athlètes, 10 pays) et
              2024.
            </div>
          </div>
          <div className="cnum">
            <div className="cnum-label">Zones continentales</div>
            <div className="cnum-big">
              <Counter to={4} />
            </div>
            <div className="cnum-desc">
              Nord, Ouest, Centre-Est, Australe — toutes à structurer
              démocratiquement.
            </div>
          </div>
        </div>

        <div className="contexte-diag">
          <figure className="contexte-photo reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/photo-03.JPG"
              alt="Sur le terrain du kickboxing africain"
              loading="lazy"
            />
            <figcaption>
              <span className="loc">Championnats nationaux · Sénégal</span>
              <span className="title">Sur le terrain du kickboxing africain</span>
            </figcaption>
          </figure>

          <div className="contexte-right">
            <div className="reveal">
              <h3>Des signaux positifs à capitaliser.</h3>
              <p>
                De nouveaux membres ont rejoint la famille continentale — Malawi
                (2022), Guinée-Bissau et Bénin (2024). Des médailles africaines
                ont été décrochées aux World Combat Games par le{' '}
                <strong>Sénégal</strong>, l&apos;<strong>Égypte</strong>, le{' '}
                <strong>Maroc</strong> et <strong>Maurice</strong>. Les
                programmes de formation d&apos;entraîneurs et d&apos;arbitres
                progressent.
              </p>
              <p>
                Ce qui monte, c&apos;est l&apos;audience. Ce qui manque,
                c&apos;est l&apos;institution.
              </p>
            </div>

            <div className="fragilites reveal d1">
              <div className="fragilites-title">Failles documentées</div>
              <ul>
                <li>Absence de compte bancaire opérationnel de WAKO Africa</li>
                <li>
                  Absence d&apos;auditeur indépendant depuis l&apos;Assemblée
                  Générale 2024
                </li>
                <li>
                  Verrou juridique de l&apos;Article 32 — rares fédérations
                  éligibles à la lettre
                </li>
                <li>
                  Relation déséquilibrée avec WAKO International (quotas,
                  financement)
                </li>
                <li>
                  Absence de plateforme digitale commune aux fédérations
                  membres
                </li>
                <li>Communication institutionnelle quasi inexistante</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
