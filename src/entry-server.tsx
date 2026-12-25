import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { LANGUAGE_INFO, LANGUAGES, type Language } from '@/config/languages';
import { localizePath } from '@/config/routes';
import { siteConfig } from '@/config/site';
import { getI18n } from '@/i18n';
import { buildHeaders, buildRobots, buildSecurityTxt, buildSitemap } from '@/seo/files';
import { getHead, renderHead } from '@/seo/head';
import { allPagePaths } from '@/seo/pages';
import { createRoutes } from './routes';

export { allPagePaths, LANGUAGES, localizePath };

const routes = createRoutes();
const handler = createStaticHandler(routes);

export interface RenderedPage {
  readonly head: string;
  readonly body: string;
  readonly language: Language;
  readonly direction: 'ltr' | 'rtl';
}

export async function renderPage(path: string, language: Language): Promise<RenderedPage> {
  const { t } = await getI18n(language);
  const request = new Request(`https://prerender.invalid${localizePath(path, language)}`);
  const context = await handler.query(request);
  if (context instanceof Response) throw new Error(`Unexpected redirect while rendering ${path}`);

  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouterProvider
        router={createStaticRouter(handler.dataRoutes, context)}
        context={context}
        hydrate={false}
      />
    </StrictMode>,
    {
      onError(error) {
        throw error;
      },
    },
  );
  return {
    head: renderHead(getHead(path, language, t, siteConfig)),
    body: await new Response(prelude).text(),
    language,
    direction: LANGUAGE_INFO[language].direction,
  };
}

/** Files that depend on the site configuration. A null value means the file must not exist. */
export function buildSiteFiles(): Record<string, string | null> {
  return {
    'robots.txt': buildRobots(siteConfig),
    'sitemap.xml': buildSitemap(siteConfig),
    _headers: buildHeaders(siteConfig),
    '.well-known/security.txt': buildSecurityTxt(siteConfig, new Date()),
  };
}
