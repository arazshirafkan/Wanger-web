import i18next, { type i18n } from 'i18next';
import { initReactI18next } from 'react-i18next';
import type { Language } from '@/config/languages';
import type en from './locales/en.json';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: typeof en };
  }
}

const loaders: Record<Language, () => Promise<{ default: object }>> = {
  en: () => import('./locales/en.json'),
  fa: () => import('./locales/fa.json'),
};

const instances = new Map<Language, Promise<i18n>>();

async function createI18n(language: Language): Promise<i18n> {
  const { default: translation } = await loaders[language]();
  const instance = i18next.createInstance();
  await instance.use(initReactI18next).init({
    lng: language,
    // No fallback language: a missing Persian string must fail the tests, not show English.
    fallbackLng: false,
    resources: { [language]: { translation } },
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });
  return instance;
}

/**
 * One immutable instance per language. The layout provides the instance for the current URL, so a
 * language can never change under a page that is already rendered, on the server or in the browser.
 * Each language is its own chunk: a visitor downloads only the one they read.
 */
export function getI18n(language: Language): Promise<i18n> {
  let instance = instances.get(language);
  if (!instance) {
    instance = createI18n(language);
    instances.set(language, instance);
    // A failed download (offline) must be retried on the next attempt.
    instance.catch(() => instances.delete(language));
  }
  return instance;
}
