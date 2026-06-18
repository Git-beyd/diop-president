// Thin, consent-safe wrapper around Microsoft Clarity custom events / tags.
// Anything here is a no-op until the visitor has accepted cookies (Clarity is
// only initialised after consent — see components/ClarityAnalytics.tsx), so
// callers never need to check consent themselves.

import Clarity from '@microsoft/clarity';
import { getConsent } from '@/lib/consent';

function enabled(): boolean {
  return typeof window !== 'undefined' && getConsent() === 'accepted';
}

/** Track a named action (Clarity "smart event"). */
export function track(eventName: string): void {
  if (!enabled()) return;
  try {
    Clarity.event(eventName);
  } catch {
    /* analytics must never break the UI */
  }
}

/** Attach a filterable tag to the current session. */
export function tag(key: string, value: string | string[]): void {
  if (!enabled()) return;
  try {
    Clarity.setTag(key, value);
  } catch {
    /* analytics must never break the UI */
  }
}
