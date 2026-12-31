# Architecture

A static website. A build produces complete HTML files; there is no server code, database or account.

```text
content + locales ─┐
                   ├─ vite build ──────────► JS, CSS, fonts
components + pages ┘        │
                            └─ prerender ──► one HTML file per page and language
                                             robots.txt, _headers, sitemap.xml, security.txt
```

## Request flow

1. Cloudflare Pages returns finished HTML with the right `lang`, `dir`, title and metadata.
2. The browser loads the code for that page and that language, then React takes over the existing HTML.
3. Later navigation loads only the next page's chunk.

## Decisions

| Decision                                                           | Reason                                                                                              |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| Prerender every page                                               | Link previews and search engines read HTML, first paint is fast, and pages work without JavaScript. |
| English at `/`, Persian at `/fa`                                   | Each translation has its own address that can be shared and indexed.                                |
| Saved language applies only at `/`                                 | A shared link must open what it names.                                                              |
| One i18next instance per language                                  | The language cannot change under a page that is already rendered.                                   |
| No fallback language                                               | A missing Persian string fails a test and never appears in English.                                 |
| Product and legal text in typed files                              | A missing translation is a type error. Interface text stays in JSON.                                |
| `Localized` content is checked by TypeScript, not a schema library | Content is part of the code, so a runtime validator would add weight without catching more.         |
| TypeScript 6.0                                                     | `typescript-eslint` does not support TypeScript 7 yet.                                              |
| Playwright pinned to 1.63                                          | It matches the browser in the development environment.                                              |
| axe instead of `eslint-plugin-jsx-a11y`                            | The plugin does not support ESLint 10. axe tests the rendered page.                                 |

## Independent products

The website links to products and shares nothing with them: no code, session or data. Each product keeps its own backend, database, authentication and deployment.

## Wanger Platform integration

The separate `Wanger-platform` repository now contains the shared FastAPI service, PostgreSQL schema, OpenID Connect identity provider, product APIs, dashboard and Python and TypeScript SDKs. Its implementation and automated checks exist, but the service has **not been deployed** and no product is connected.

This website remains a static, public information site. It has no account, session, database or backend, and it does not need a Wanger ID login. The Platform is listed as a product and linked to its source repository; this is a documented product relationship, not a live authentication integration.

When the Platform is deployed and a product is approved for integration:

- Use OpenID Connect authorization code flow with PKCE and exact registered redirect URIs.
- Keep each product's own session, database and authorization decisions. Never share a parent-domain session cookie or access another product's database.
- Link existing accounts only after a verified sign-in or another approved proof of ownership. Never merge accounts by an unverified email address.
- Keep essential product functions independent of Platform availability.
- Do not publish a production endpoint or change DNS, hosting or paid infrastructure without the owner's explicit approval.


## Known limitations

- React, the router and i18next make up most of the roughly 140 kB (gzip) main script. Page text is readable before it loads.
- Product, update and legal text sits in the main chunk, because page titles are built from it. Split it if the content grows a lot.
- Structured data is limited to facts we can support. There is no `Organization` entry, because no legal entity is verified.
