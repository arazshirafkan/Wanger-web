import type { RouteObject } from 'react-router';
import { createLayout } from '@/components/layout/Layout';
import { RouteError } from '@/components/RouteError';
import { DEFAULT_LANGUAGE, LANGUAGES, type Language } from '@/config/languages';
import { PATHS } from '@/config/routes';
import { getI18n } from '@/i18n';

const relative = (path: string) => path.slice(1);

// Each page is its own chunk and is downloaded when it is first visited.
const pages: RouteObject[] = [
  { index: true, lazy: () => import('@/pages/HomePage') },
  { path: relative(PATHS.products), lazy: () => import('@/pages/ProductsPage') },
  { path: `${relative(PATHS.products)}/:slug`, lazy: () => import('@/pages/ProductPage') },
  { path: relative(PATHS.platform), lazy: () => import('@/pages/PlatformPage') },
  { path: relative(PATHS.about), lazy: () => import('@/pages/AboutPage') },
  { path: relative(PATHS.trust), lazy: () => import('@/pages/TrustPage') },
  { path: relative(PATHS.updates), lazy: () => import('@/pages/UpdatesPage') },
  { path: `${relative(PATHS.updates)}/:slug`, lazy: () => import('@/pages/UpdatePage') },
  { path: relative(PATHS.contact), lazy: () => import('@/pages/ContactPage') },
  { path: 'legal/:document', lazy: () => import('@/pages/LegalPage') },
  { path: '*', lazy: () => import('@/pages/NotFoundPage') },
];

const createLanguageRoute = (language: Language): RouteObject => ({
  path: language === DEFAULT_LANGUAGE ? '/' : `/${language}`,
  lazy: async () => ({ Component: createLayout(await getI18n(language)) }),
  HydrateFallback: () => null,
  ErrorBoundary: RouteError,
  children: pages.map((page) => ({ ...page })),
});

export const createRoutes = (): RouteObject[] => LANGUAGES.map(createLanguageRoute);
