import type { Localized } from '@/config/languages';

/** Kept outside the language files, because a failed language file is one way to see this text. */
export const errorText = {
  title: { en: 'This page could not be loaded', fa: 'این صفحه بارگذاری نشد' },
  body: {
    en: 'Check your connection and try again. If it keeps happening, the site may have just been updated.',
    fa: 'اتصال اینترنت را بررسی کنید و دوباره امتحان کنید. اگر ادامه داشت، شاید سایت همین حالا به‌روز شده باشد.',
  },
  retry: { en: 'Reload the page', fa: 'بارگذاری دوباره' },
} as const satisfies Record<string, Localized>;
