import Image from "next/image";
import ReferenceGrid from "@/components/ui/ReferenceGrid";
import StatGrid from "@/components/ui/StatGrid";

const REFS = [
  "JO Dakar 2026",
  "JO Paris 2024",
  "BCEAO",
  "Ministère des Finances du Sénégal",
  "Inspection Générale d’État",
  "Banque Agricole",
  "Caisse des Dépôts et Consignations",
  "AXA",
  "Web Summit",
  "UNICEF",
  "M6",
  "BHS",
  "BDK",
  "RTL",
];

export default function Candidat() {
  return (
    <section id="candidat" className="section candidat">
      <div className="candidat-portrait">
        <Image
          src="/images/portrait-02.jpg"
          alt="Yakhya Diop en survêtement WAKO"
          width={1275}
          height={1700}
          sizes="(max-width: 960px) 100vw, 40vw"
        />
      </div>

      <div className="section-inner candidat-inner">
        <header className="section-head reveal">
          <h2 className="section-title">Le candidat</h2>
          <p className="section-lede">
            Découvrez le parcours, l’expérience et les convictions qui portent
            cette candidature.
          </p>
        </header>

        <h3
          className="display reveal"
          style={{
            fontSize: "1.1rem",
            letterSpacing: "0.06em",
            margin: "0 0 0.9rem",
          }}
        >
          Références &amp; expériences
        </h3>
        <ReferenceGrid items={REFS} />

        <div className="profile-band reveal">
          <span className="who">Yakhya Diop</span>
          <span>
            — Un profil de bâtisseur : sport, technologie, gouvernance.
          </span>
        </div>

        <div className="parcours reveal">
          <h3 className="block-label">Parcours</h3>
          <div className="bio-grid">
            <div className="bio-item">
              <h4>Président de fédération</h4>
              <p>
                Fédération Sénégalaise de Kickboxing et Disciplines Associées
                (membre officiel WAKO).
              </p>
            </div>
            <div className="bio-item">
              <h4>Ingénieur expert en informatique</h4>
              <p>
                SUPINFO International University, Paris. Doctorant en
                cybersécurité et Open Banking (ESP-UCAD, Dakar).
              </p>
            </div>
            <div className="bio-item">
              <h4>Coordonnateur général d’événements</h4>
              <p>
                Gestion de projets d’envergure internationale et de comités de
                pilotage.
              </p>
            </div>
            <div className="bio-item">
              <h4>Harvard Business School</h4>
              <p>Executive Education — stratégie, leadership et management.</p>
            </div>
            <div className="bio-item" style={{ gridColumn: "span 2" }}>
              <h4>Plus de 16 ans d’expérience</h4>
              <p>
                Président et associé de plusieurs entreprises (+80
                collaborateurs) : cybersécurité, audit, conformité, R&amp;D,
                transformation digitale, transport, sport et événementiel.
              </p>
            </div>
          </div>
          {/* <div className="bio-summary">
            <StatGrid
              columns={3}
              stats={[
                { value: '+16 ans', prefix: '+', num: 16, suffix: ' ans', label: 'd’expérience dirigeante' },
                { value: '+80', prefix: '+', num: 80, label: 'collaborateurs' },
                { value: '3', num: 3, label: 'domaines : sport · technologie · gouvernance' },
              ]}
            />
          </div> */}
        </div>
      </div>
    </section>
  );
}
