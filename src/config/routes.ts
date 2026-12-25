import { DEFAULT_LANGUAGE, type Language } from './languages';

/** Paths without a language prefix. English lives at the root, Persian under /fa. */
export const PATHS = {
  home: '/',
  products: '/products',
  platform: '/platform',
  about: '/about',
  trust: '/trust',
  updates: '/updates',
  contact: '/contact',
  privacy: '/legal/privacy',
  terms: '/legal/terms',
  cookies: '/legal/cookies',
} as const;

export const productPath = (slug: string) => `${PATHS.products}/${slug}`;
export const updatePath = (slug: string) => `${PATHS.updates}/${slug}`;

export function localizePath(path: string, language: Language): string {
  if (language === DEFAULT_LANGUAGE) return path;
  return path === '/' ? `/${language}` : `/${language}${path}`;
}

/** Splits a URL path into its language and its language-neutral path. */
export function parsePath(pathname: string): { language: Language; path: string } {
  const trimmed = pathname.replace(/\/+$/, '') || '/';
  const match = /^\/fa(?=\/|$)/.exec(trimmed);
  if (!match) return { language: 'en', path: trimmed };
  return { language: 'fa', path: trimmed.slice(3) || '/' };
}
