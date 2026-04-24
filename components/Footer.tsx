'use client';
import { useCallback } from 'react';

const NAV_SECTIONS = [
  { id: 'methode', label: 'La méthode' },
  { id: 'candidat', label: 'Le candidat' },
  { id: 'contexte', label: 'Le contexte' },
  { id: 'engagements', label: 'Les 10 engagements' },
  { id: 'charte', label: 'La charte éthique' },
  { id: 'signer', label: "Signer l'appel" },
];

export default function Footer() {
  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <footer id="contact">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="f-name">Yakhya Diop</div>
            <div className="f-role">
              Candidat · Présidence WAKO Africa · 2026-2030
            </div>
            <p>
              Le changement du kickboxing africain ne se décrète pas — il se
              construit ensemble. Une présidence qui sert les fédérations
              membres. Rien d&apos;autre.
            </p>
          </div>

          <div className="footer-col">
            <h5>Contact</h5>
            <a href="mailto:contact@yakhyapresident.org">contact@</a>
            <a href="mailto:presse@yakhyapresident.org">presse@</a>
            <a href="mailto:soutien@yakhyapresident.org">soutien@</a>
            <a href="mailto:equipe@yakhyapresident.org">equipe@</a>
          </div>

          <div className="footer-col">
            <h5>Navigation</h5>
            {NAV_SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollTo(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="footer-col">
            <h5>Informations</h5>
            <p>yakhyapresident.org</p>
            <p>Dakar — Sénégal</p>
            <p>
              Campagne officielle
              <br />
              Mandat 2026-2030
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © MMXXVI · Comité de campagne Yakhya Diop · Tous droits réservés
          </span>
          <em>
            « Une parole tenue quand elle n&apos;engage plus rien est la seule
            qui vaille. »
          </em>
          <span>yakhyapresident.org</span>
        </div>
      </div>
    </footer>
  );
}
