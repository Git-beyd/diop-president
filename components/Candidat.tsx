import Counter from './Counter';

export default function Candidat() {
  return (
    <section className="section" id="candidat">
      <div className="section-inner">
        <div className="section-head">
          <div className="section-kicker reveal">Le candidat</div>
          <h2 className="section-title reveal d1">
            Une trajectoire institutionnelle <em>et de terrain.</em>
          </h2>
        </div>

        <div className="candidat">
          <div className="bio-content reveal">
            <p>
              <strong>Yakhya Diop</strong> préside la Fédération Sénégalaise de
              Kickboxing &amp; Muay Thaï. Membre du Comité Scientifique de
              WAKO Africa pour la Zone 2, il connaît la confédération
              continentale de l&apos;intérieur et a contribué à ses travaux
              techniques sans se positionner dans les jeux d&apos;influence.
            </p>

            <figure className="bio-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/photo-04.JPG"
                alt="Yakhya Diop en représentation officielle"
                loading="lazy"
              />
              <figcaption>
                <span className="loc">Dakar · 2026</span>
                <span className="title">
                  En représentation officielle de la Fédération Sénégalaise
                </span>
              </figcaption>
            </figure>

            <p>
              Au-delà du tatami, il assume la Direction de la Cybersécurité du
              Comité d&apos;Organisation des{' '}
              <strong>Jeux Olympiques de la Jeunesse Dakar 2026</strong> —
              première édition africaine des Jeux. À la tête de Saiyans
              Consulting, il accompagne depuis plus d&apos;une décennie des
              institutions sportives et étatiques africaines dans leur
              transformation numérique.
            </p>
            <p>
              Reçu à plusieurs reprises au plus haut niveau de l&apos;État
              sénégalais, il a porté la voix du kickboxing africain auprès de
              la diplomatie sportive continentale. La candidature présentée ici
              s&apos;inscrit dans cette continuité.
            </p>

            <div className="credentials">
              <div className="cred-row">
                <span className="k">Fonction</span>
                <span className="v">
                  <strong>Président</strong> — Fédération Sénégalaise de
                  Kickboxing &amp; Muay Thaï
                </span>
              </div>
              <div className="cred-row">
                <span className="k">WAKO Africa</span>
                <span className="v">
                  Membre du <strong>Comité Scientifique</strong>, Zone 2
                </span>
              </div>
              <div className="cred-row">
                <span className="k">JOJ Dakar 2026</span>
                <span className="v">
                  <strong>Directeur Cybersécurité</strong> · COJOJ
                </span>
              </div>
              <div className="cred-row">
                <span className="k">Secteur privé</span>
                <span className="v">
                  <strong>Directeur Général</strong> — Saiyans Consulting
                </span>
              </div>
              <div className="cred-row">
                <span className="k">Résidence</span>
                <span className="v">Dakar, Sénégal</span>
              </div>
            </div>
          </div>

          <div className="bilan reveal d1">
            <div className="bilan-head">
              <span className="title">Bilan FSBKMT</span>
              <span className="period">2016 — 2026</span>
            </div>
            <div className="bilan-stats">
              <div className="bstat">
                <div className="bstat-num">
                  <Counter to={12} />
                  <span className="plus">+</span>
                </div>
                <div className="bstat-label">
                  Championnats nationaux organisés
                </div>
              </div>
              <div className="bstat">
                <div className="bstat-num">
                  <Counter to={5} />
                  <span className="plus">+</span>
                </div>
                <div className="bstat-label">
                  Médailles WAKO aux Championnats d&apos;Afrique
                </div>
              </div>
              <div className="bstat">
                <div className="bstat-num">
                  <Counter to={500} />
                  <span className="plus">+</span>
                </div>
                <div className="bstat-label">Athlètes fédérés &amp; encadrés</div>
              </div>
            </div>
            <div className="bilan-list">
              <div className="bilan-list-title">Réalisations majeures</div>
              <div className="bilan-item">
                Structuration des clubs régionaux et mise en place d&apos;une
                ligue nationale compétitive
              </div>
              <div className="bilan-item">
                Partenariats institutionnels avec les ministères des Sports et
                de la Jeunesse
              </div>
              <div className="bilan-item">
                Intégration du kickboxing sénégalais dans l&apos;agenda
                olympique — JOJ Dakar 2026
              </div>
              <div className="bilan-item">
                Formation d&apos;arbitres et d&apos;entraîneurs certifiés WAKO
                sur le territoire national
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
