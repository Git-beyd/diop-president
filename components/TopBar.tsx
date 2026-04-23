'use client';

type Lang = 'FR' | 'EN';

export default function TopBar({
  lang,
  setLang,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
}) {
  return (
    <div className="top-bar">
      <div className="brand-mark">
        <div className="brand-mark-icon" />
        <div>
          DIOP · 2026
          <small>WAKO Africa</small>
        </div>
      </div>
      <div className="lang-tog">
        <button
          className={lang === 'FR' ? 'active' : ''}
          onClick={() => setLang('FR')}
          type="button"
        >
          FR
        </button>
        <button
          className={lang === 'EN' ? 'active' : ''}
          onClick={() => setLang('EN')}
          type="button"
        >
          EN
        </button>
      </div>
    </div>
  );
}
