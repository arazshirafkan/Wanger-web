# Wanger website

The official website of the Wanger technology ecosystem: **One Ecosystem. Multiple Products. One Vision.**

It presents every Wanger product, in English and Persian, with a release status checked against the product's own repository.

**State:** preview-ready. The production domain `wanger.uk` is registered, but the site is not deployed and the domain is not connected to Cloudflare Pages. Legal text has not been reviewed. See [what is open](docs/roadmap.md).

## Features

- English (default) and Persian, with full right-to-left layout, Persian digits and the Solar Hijri calendar.
- One typed product registry that feeds every page, including the hero graphic and the architecture diagram.
- Every page is prerendered to static HTML and works without JavaScript.
- Strict Content Security Policy. No cookies, analytics, third-party scripts or backend.
- Previews are never indexed; canonical URLs, sitemap and social images switch on with the production domain.

## Technology

React 19, TypeScript, Vite, Tailwind CSS 4, React Router, i18next, Lucide, Vitest, Testing Library, Playwright, axe, ESLint, Prettier.

## Start

Requires Node.js 22.22.2 or newer.

```bash
npm ci
npm run dev        # http://localhost:5173
```

No configuration is needed. Optional public settings are described in [`.env.example`](.env.example).

## Commands

| Command               | What it does                                                           |
| --------------------- | ---------------------------------------------------------------------- |
| `npm run dev`         | Development server                                                     |
| `npm run build`       | Type check, build and prerender into `dist/`                           |
| `npm run preview`     | Serve `dist/` like Cloudflare Pages. Local use only, not a server      |
| `npm test`            | Unit and integration tests                                             |
| `npm run test:e2e`    | Browser and accessibility tests on `dist/` (run `npm run build` first) |
| `npm run lint`        | ESLint with type information                                           |
| `npm run format`      | Format with Prettier                                                   |
| `npm run audit`       | Check dependencies for known vulnerabilities                           |
| `npm run check:links` | Open every external link in `dist/`, including the files an app needs  |
| `npm run check`       | Format check, lint, tests and build                                    |

The first end-to-end run on a new machine needs `npx playwright install`. To use one browser only: `npm run test:e2e -- --project chromium-desktop`.

## Structure

```text
src/
  config/       languages, routes, product addresses, site settings
  content/      products, updates and legal text, each in both languages
  i18n/         interface text (locales/en.json, locales/fa.json)
  components/   ui (design system), layout, product, home
  pages/        one file per page, each loaded on demand
  seo/          metadata, sitemap, robots.txt, security headers
  styles/       design tokens
scripts/        prerendering, local preview server, social images
e2e/            Playwright tests
```

## Documentation

- [Architecture](docs/architecture/overview.md) and [product registry](docs/architecture/product-registry.md)
- [Design system](docs/design-system/overview.md)
- [Editing content](docs/content/content-management.md)
- [Cloudflare Pages](docs/deployment/cloudflare-pages.md) and [domain connection](docs/deployment/domain-connection.md)
- [Security review](docs/security/security-review.md)
- [Roadmap and open items](docs/roadmap.md)
- [Contributing](CONTRIBUTING.md), [security policy](SECURITY.md), [changelog](CHANGELOG.md)

## Licence

No licence has been chosen. All rights are reserved until the owner adds one. The bundled fonts, Instrument Sans and Vazirmatn, use the SIL Open Font License.
