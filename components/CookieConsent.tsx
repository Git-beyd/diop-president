'use client';

import { useEffect, useState } from 'react';
import { ui } from '@/content/ui';
import { useLocale } from '@/components/LanguageProvider';

const CONSENT_KEY = 'yd-cookie-consent';

export default function CookieConsent() {
  const { locale } = useLocale();
  const t = ui[locale].cookie;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CONSENT_KEY);
      if (stored !== 'accepted' && stored !== 'declined') setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const decide = (choice: 'accepted' | 'declined') => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
      document.cookie = `${CONSENT_KEY}=${choice};path=/;max-age=15552000;samesite=lax`;
    } catch {
      /* ignore storage errors */
    }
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
