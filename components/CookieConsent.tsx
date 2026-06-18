'use client';

import { useEffect, useState } from 'react';
import { ui } from '@/content/ui';
import { useLocale } from '@/components/LanguageProvider';
import { getConsent, setConsent, type ConsentChoice } from '@/lib/consent';

export default function CookieConsent() {
  const { locale } = useLocale();
  const t = ui[locale].cookie;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getConsent() === null) setVisible(true);
  }, []);

  const decide = (choice: ConsentChoice) => {
    setConsent(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookies">
      <p className="cookie-text">{t.message}</p>
      <div className="cookie-actions">
        <button
          type="button"
          className="cookie-btn cookie-btn--ghost"
          onClick={() => decide('declined')}
        >
          {t.decline}
        </button>
        <button
          type="button"
          className="cookie-btn cookie-btn--solid"
          onClick={() => decide('accepted')}
        >
          {t.accept}
        </button>
      </div>
    </div>
  );
}
