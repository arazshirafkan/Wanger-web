import type { i18n } from 'i18next';
import { useEffect, useRef, type ReactNode } from 'react';
import { I18nextProvider, useTranslation } from 'react-i18next';
import { Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router';
import { LANGUAGE_INFO } from '@/config/languages';
import { parsePath } from '@/config/routes';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/i18n/useLanguage';
import { applyHead, getHead } from '@/seo/head';
import { Footer } from './Footer';
import { Header } from './Header';

/** Keeps the document head and the html element in step with the current page. */
function useDocument() {
  const { t } = useTranslation();
  const language = useLanguage();
  const { pathname } = useLocation();
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = LANGUAGE_INFO[language].direction;
    applyHead(getHead(parsePath(pathname).path, language, t, siteConfig));
  }, [pathname, language, t]);
}

function NavigationProgress() {
  const { t } = useTranslation();
  const loading = useNavigation().state === 'loading';
  return (
    <div role="status" className="fixed inset-x-0 top-0 z-30 h-1 overflow-hidden">
      {loading && (
        <>
          <span className="sr-only">{t('common.loading')}</span>
          <span className="block h-full w-1/4 animate-loading-bar bg-blue-300" />
        </>
      )}
    </div>
  );
}

export function PageFrame({ children }: { readonly children: ReactNode }) {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);
  useDocument();

  // After client-side navigation, move focus to the new page as a full page load would.
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (!hash) mainRef.current?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return (
    <>
      <a
        href="#main"
        className="fixed start-4 top-4 z-40 -translate-y-24 rounded-md bg-white px-4 py-3 font-semibold text-ink focus:translate-y-0"
      >
        {t('nav.skipToContent')}
      </a>
      <NavigationProgress />
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="on-light outline-none">
        {children}
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}

/** Layout route component for one language. */
export function createLayout(instance: i18n) {
  return function Layout() {
    return (
      <I18nextProvider i18n={instance}>
        <PageFrame>
          <Outlet />
        </PageFrame>
      </I18nextProvider>
    );
  };
}
