import { meta } from '@/content/meta';

const LINKS = [
  { id: 'candidat', label: 'Le candidat' },
  { id: 'contexte', label: 'Contexte mondial' },
  { id: 'diagnostic', label: 'Diagnostic' },
  { id: 'programme-piliers', label: 'Programme' },
  { id: 'feuille-de-route', label: 'Feuille de route' },
  { id: 'soutenir', label: 'Soutenir' },
];

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <b>Yakhya Diop</b>
            <p>
              Candidature à la présidence de la Confédération Africaine de Kickboxing — WAKO Africa.
              Mandat {meta.mandate}. {meta.tagline}
            </p>
          </div>

          <div className="footer-col">
            <h5>Navigation</h5>
            {LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`}>
                {l.label}
              </a>
            ))}
          </div>

          <div className="footer-col">
            <h5>Contact &amp; réseaux</h5>
            <a href={meta.mailto}>Soutenir la candidature</a>
            <a href={meta.social.instagram} target="_blank" rel="noopener noreferrer">Instagram · {meta.social.handle}</a>
            <a href={meta.social.x} target="_blank" rel="noopener noreferrer">X · {meta.social.handle}</a>
            <a href={meta.social.tiktok} target="_blank" rel="noopener noreferrer">TikTok · {meta.social.handle}</a>
            <a href={meta.siteUrl}>{meta.site}</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 · Comité de campagne Yakhya Diop · Élection le {meta.electionDate}, {meta.electionPlace}.</span>
          <span>{meta.site}</span>
        </div>
      </div>
    </footer>
  );
}
