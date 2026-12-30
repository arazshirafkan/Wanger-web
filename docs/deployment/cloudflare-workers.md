# Cloudflare Workers deployment

The production website is served by Cloudflare Workers Static Assets. It is not a Cloudflare Pages project.

## Production resource

- Worker name: `wanger-web`
- Environment: production
- Static asset directory: `./dist`
- Production domains: `wanger.uk` and `www.wanger.uk`
- Canonical hostname: `wanger.uk`
- Worker custom domains are enabled for both hostnames.
- Cloudflare redirect rule `wanger_www_to_apex` returns HTTP 301 from `www.wanger.uk` to `https://wanger.uk`, preserving path and query string.
- Cloudflare Always Use HTTPS is enabled.

## Build and deploy

The checked-in `wrangler.jsonc` is the source of truth for the Worker configuration:

- `name`: `wanger-web`
- `compatibility_date`: `2026-12-17`
- `assets.directory`: `./dist`
- `assets.html_handling`: `auto-trailing-slash`
- `assets.not_found_handling`: `404-page`

From the repository root:

```bash
npm ci
npm run build
npx wrangler deploy
```

The current production deployments were uploaded with Wrangler. GitHub Actions validates the repository but does not deploy it automatically. A green CI run must not be described as a successful production deployment. After a Wrangler deploy, check the deployment in Cloudflare and run the live smoke test below.

## Public build-time variables

These variables are compiled into the static assets. They are not runtime Worker secrets:

| Variable              | Production value                         |
| --------------------- | ---------------------------------------- |
| `VITE_SITE_URL`       | `https://wanger.uk`                      |
| `VITE_ALLOW_INDEXING` | `true`                                   |
| `VITE_CONTACT_EMAIL`  | Only set to a monitored mailbox          |
| `VITE_SECURITY_EMAIL` | Only set to a monitored security mailbox |

All `VITE_*` values are public. Never place API tokens, passwords or private keys in them. Preview builds must remain non-indexable. The build intentionally rejects invalid origins and indexing without a valid site URL.

## Verify the live site

Run `npm run check:production`. It checks:

1. HTTPS and the apex home page return a successful HTML response.
2. The canonical link points to `https://wanger.uk`.
3. The page is not marked `noindex`.
4. `robots.txt` permits crawling and advertises the sitemap.
5. `sitemap.xml` is reachable and includes the canonical home page.
6. `www` returns HTTP 301 to the apex host, preserving path and query.
7. The Persian home page returns 200.
8. An unknown path returns 404.
9. The Content Security Policy and basic security headers are present.

The same live smoke check runs in GitHub Actions after successful CI on pushes to `main`. It checks the deployed website, not a local build.

## Security and operations

The Worker version configuration includes a strict Content Security Policy, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy` and a restrictive Permissions Policy. Review any change to these headers against the app's actual needs.

Do not enable Rocket Loader, Email Obfuscation or injected analytics scripts without reviewing the CSP and privacy policy. Do not add HSTS `includeSubDomains` until every product subdomain serves HTTPS.

For rollback, use Cloudflare Workers Deployments to move traffic back to a known-good Worker version. Record the version ID and associated Git commit in the release notes before and after each production deployment.
