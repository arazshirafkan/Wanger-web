import { LANGUAGE_INFO, type Language } from '@/config/languages';

/** Formats an ISO date (YYYY-MM-DD). Persian uses the Solar Hijri calendar and Persian digits. */
export function formatDate(isoDate: string, language: Language): string {
  return new Intl.DateTimeFormat(LANGUAGE_INFO[language].locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export function formatNumber(value: number, language: Language): string {
  return new Intl.NumberFormat(LANGUAGE_INFO[language].locale).format(value);
}

/** Formats a year without digit grouping. */
export function formatYear(year: number, language: Language): string {
  return new Intl.NumberFormat(LANGUAGE_INFO[language].locale, { useGrouping: false }).format(year);
}
