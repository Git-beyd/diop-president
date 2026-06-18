'use client';

import { useLocale } from '@/components/LanguageProvider';
import { ui } from '@/content/ui';

export default function LanguageSwitcher({
  className = '',
  tone = 'light',
}: {
  className?: string;
  tone?: 'light' | 'dark';
}) {
  const { locale, setLocale } = useLocale();
  const t = ui[locale];

  return (
    <div
      className={`lang-switch lang-switch--${tone} ${className}`.trim()}
      role="group"
      aria-label={t.language}
    >
      <button
        type="button"
        className={`lang-switch-btn ${locale === 'fr' ? 'active' : ''}`}
        aria-pressed={locale === 'fr'}
        aria-label={t.switchToFr}
        onClick={() => setLocale('fr')}
      >
        {t.languageFr}
      </button>
      <span className="lang-switch-sep" aria-hidden="true">
        /
      </span>
      <button
        type="button"
        className={`lang-switch-btn ${locale === 'en' ? 'active' : ''}`}
        aria-pressed={locale === 'en'}
        aria-label={t.switchToEn}
        onClick={() => setLocale('en')}
      >
        {t.languageEn}
      </button>
    </div>
  );
}
