import { isLanguage, type Language } from '@/config/languages';

export const LANGUAGE_STORAGE_KEY = 'wanger.language';

/** Storage can be unavailable (private mode, blocked site data); the site works without it. */
export function readLanguagePreference(): Language | null {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isLanguage(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function saveLanguagePreference(language: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // The choice then lasts for this visit only, through the URL.
  }
}
