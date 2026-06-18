'use client';

import { meta } from '@/content/meta';
import { ui } from '@/content/ui';
import { useLocale } from '@/components/LanguageProvider';
import { useSupportModal } from '@/components/SupportModal';

const LINK_KEYS = [
  'candidat',
  'contexte',
  'diagnostic',
  'programme-piliers',
  'feuille-de-route',
  'soutenir',
] as const;

const LINK_TARGET: Record<string, string> = {
  candidat: 'candidat',
  contexte: 'contexte',
  diagnostic: 'diagnostic',
  'programme-piliers': 'programme-piliers',
  'feuille-de-route': 'feuille-de-route',
  soutenir: 'soutenir',
};

export default function Footer() {
  const { locale } = useLocale();
  const t = ui[locale];
  const { openModal } = useSupportModal();
  const electionDate = locale === 'fr' ? meta.electionDate : meta.electionDateEn;
  const electionLine =
    locale === 'fr'
      ? `Élection le ${electionDate}, ${meta.electionPlace}.`
      : `Election on ${electionDate}, ${meta.electionPlace}.`;

  return (
    <footer className="footer" id="contact">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <b>Yakhya Diop</b>
            <p>
              {t.footer.blurb} {locale === 'fr' ? 'Mandat' : 'Mandate'} {meta.mandate}. {t.tagline}
            </p>
          </div>

          <div className="footer-col">
            <h5>{t.footer.navigation}</h5>
            {LINK_KEYS.map((k) => (
              <a key={k} href={`#${LINK_TARGET[k]}`}>
                {t.nav[k]}
              </a>
            ))}
          </div>

          <div className="footer-col">
            <h5>{t.footer.contactSocials}</h5>
            <button type="button" onClick={openModal}>{t.supportCandidacy}</button>
            <a href={meta.social.instagram} target="_blank" rel="noopener noreferrer">Instagram · {meta.social.handle}</a>
            <a href={meta.social.x} target="_blank" rel="noopener noreferrer">X · {meta.social.handle}</a>
            <a href={meta.social.tiktok} target="_blank" rel="noopener noreferrer">TikTok · {meta.social.handle}</a>
            <a href={meta.siteUrl}>{meta.site}</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 · {t.footer.rights} · {electionLine}</span>
          <span>{meta.site}</span>
        </div>
      </div>
    </footer>
  );
}
