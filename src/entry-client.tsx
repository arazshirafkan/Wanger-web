import '@/styles/index.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, matchRoutes } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { parsePath } from '@/config/routes';
import { readLanguagePreference } from '@/i18n/preference';
import { createRoutes } from './routes';

async function start(container: HTMLElement) {
  const routes = createRoutes();

  // The HTML is already on screen. Load this page's chunks first so hydration matches it.
  if (container.firstElementChild) {
    const matches = matchRoutes(routes, window.location) ?? [];
    await Promise.all(
      matches.map(async ({ route }) => {
        if (typeof route.lazy !== 'function') return;
        const loaded = await route.lazy();
        Object.assign(route, loaded, { lazy: undefined });
      }),
    );
  }

  const app = (
    <StrictMode>
      <RouterProvider router={createBrowserRouter(routes)} />
    </StrictMode>
  );
  if (container.firstElementChild) hydrateRoot(container, app);
  else createRoot(container).render(app);
}

const container = document.getElementById('root');
const { path, language } = parsePath(window.location.pathname);

// Only the root address follows the saved language. Any other link opens exactly what it names.
if (path === '/' && language === 'en' && readLanguagePreference() === 'fa') {
  window.location.replace('/fa');
} else if (container) {
  void start(container);
}
