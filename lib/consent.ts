// Shared cookie-consent state used by the cookie banner and analytics.
// Consent is stored in localStorage + a cookie, and changes are broadcast on
// the window so analytics can react without a page reload.

export const CONSENT_KEY = 'yd-cookie-consent';
export const CONSENT_EVENT = 'yd-consent-change';

export type ConsentChoice = 'accepted' | 'declined';

export function getConsent(): ConsentChoice | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    return stored === 'accepted' || stored === 'declined' ? stored : null;
  } catch {
    return null;
  }
}

export function setConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
    document.cookie = `${CONSENT_KEY}=${choice};path=/;max-age=15552000;samesite=lax`;
  } catch {
    /* ignore storage errors */
  }
  try {
    window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_EVENT, { detail: choice }));
  } catch {
    /* ignore dispatch errors */
  }
}
