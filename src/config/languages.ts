export const LANGUAGES = ['en', 'fa'] as const;
export type Language = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = 'en';

interface LanguageInfo {
  /** The language's own name, shown in the switcher. */
  readonly nativeName: string;
  readonly direction: 'ltr' | 'rtl';
  /** BCP 47 locale for Intl number and date formatting. */
  readonly locale: string;
  /** Open Graph locale. */
  readonly ogLocale: string;
}

export const LANGUAGE_INFO: Readonly<Record<Language, LanguageInfo>> = {
  en: { nativeName: 'English', direction: 'ltr', locale: 'en-GB', ogLocale: 'en_GB' },
  fa: { nativeName: 'فارسی', direction: 'rtl', locale: 'fa-IR', ogLocale: 'fa_IR' },
};

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value);
}

/** Text that must exist in every supported language. A missing translation is a type error. */
export type Localized<T = string> = Readonly<Record<Language, T>>;
