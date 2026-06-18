// Single source of truth for the bilingual (FR/EN) model.

export const LOCALES = ['fr', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'fr';

// Persisted in localStorage + cookie so the choice survives reloads.
export const LOCALE_STORAGE_KEY = 'yd-locale';

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}
