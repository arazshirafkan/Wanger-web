import { useTranslation } from 'react-i18next';
import { DEFAULT_LANGUAGE, isLanguage, type Language, type Localized } from '@/config/languages';

export function useLanguage(): Language {
  const { i18n } = useTranslation();
  return isLanguage(i18n.language) ? i18n.language : DEFAULT_LANGUAGE;
}

/** Returns a function that picks the current language from structured content. */
export function useLocalized(): <T>(value: Localized<T>) => T {
  const language = useLanguage();
  return (value) => value[language];
}
