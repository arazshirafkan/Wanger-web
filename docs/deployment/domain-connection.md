# Domain connection

The production website is deployed to the Cloudflare Worker `wanger-web`. The `wanger.uk` zone is active in Cloudflare.

## Website addresses

| Address               | Intended use                      | Verified Cloudflare configuration                       |
| --------------------- | --------------------------------- | ------------------------------------------------------- |
| `wanger.uk`           | Main website and canonical origin | Enabled custom domain on production Worker `wanger-web` |
| `www.wanger.uk`       | Redirect to `https://wanger.uk`   | Enabled custom domain plus an active 301 redirect rule  |
| `architect.wanger.uk` | Architect product                 | Separate product address; migration not approved        |
| `academy.wanger.uk`   | Academy product                   | Proposed; no hosting confirmed                          |
| `medtrack.wanger.uk`  | MedTrack product                  | Proposed; restore and verify service before promotion   |
| `couples.wanger.uk`   | Couples product                   | Proposed; no public address confirmed                   |
| `hub.wanger.uk`       | Hub                               | Proposed; no public interface                           |
| `platform.wanger.uk`  | Platform                          | Proposed; no public interface                           |
| `docs.wanger.uk`      | Documentation                     | Proposed; not deployed                                  |
| `status.wanger.uk`    | Status page                       | Proposed; not deployed                                  |
| `api.wanger.uk`       | Public API                        | Proposed; no public API confirmed                       |

Only the main website is hosted on this Worker. Product subdomains are not permission to move or expose a product. Each product keeps its own hosting, backend, database and authentication until its owner approves a migration.

## Current Cloudflare configuration

- Worker: `wanger-web`, production environment.
- Custom domains: `wanger.uk` and `www.wanger.uk`, both enabled.
- Canonical host: `wanger.uk`.
- Redirect: `www.wanger.uk` to `https://wanger.uk`, HTTP 301, preserving the request path and query string.
- Always Use HTTPS: enabled.
- Zone DNS currently exposes two proxied AAAA records for the Worker custom domains. Do not replace these with guessed A records or origin IPs.
- Worker static assets are served directly; unknown paths use the configured 404 handling.

## Wrangler deployment

The repository contains `wrangler.jsonc`:

| Setting                 | Value                 |
| ----------------------- | --------------------- |
| Worker name             | `wanger-web`          |
| Compatibility date      | `2026-12-17`          |
| Static assets directory | `./dist`              |
| HTML handling           | `auto-trailing-slash` |
| Not found handling      | `404-page`            |

Build and deploy from the repository root:

```bash
npm ci
npm run build
npx wrangler deploy
```

Production deployments currently originate from Wrangler uploads. GitHub Actions runs CI but does not publish the Worker automatically. Do not claim a GitHub-to-Cloudflare auto-deploy until a deployment workflow is added and tested.

## Public build settings

These are build-time variables, not Worker runtime secrets:

- `VITE_SITE_URL=https://wanger.uk`
- `VITE_ALLOW_INDEXING=true` only for the production build.
- `VITE_CONTACT_EMAIL`: leave unset until a monitored mailbox exists.
- `VITE_SECURITY_EMAIL`: leave unset until a monitored security mailbox exists.

All `VITE_*` values are public in the generated assets. Never place API tokens, passwords or private keys in them. Preview builds must remain non-indexable.

## Production verification

Run:

```bash
npm run check:production
```

The check validates the canonical home page, the `www` 301 redirect (including path and query preservation), robots.txt, sitemap.xml, HTTPS/security headers, the Persian home route and a real 404 response. A successful local build alone does not prove that the deployed Worker serves the latest build.

## Security and mail

Cloudflare zone settings show Full SSL, an active certificate, Always Use HTTPS enabled and minimum TLS 1.2. The zone currently has no MX, SPF, DKIM or DMARC records. Do not publish mail DNS records until a mail provider is selected. If the domain will never send mail, configure an explicit SPF/DMARC policy only after confirming that no mail service needs the domain.

The Worker sends a strict Content Security Policy and other security headers. Do not enable Rocket Loader, Email Obfuscation or injected analytics scripts without reviewing the CSP and privacy policy.

Do not add HSTS `includeSubDomains` until every subdomain serves HTTPS; that setting affects every product and is slow to undo.

## Move a product

Each product migration needs the owner's approval and is done in that product's own project.

1. Add the new address in the product's hosting while the old one keeps working.
2. Update its OAuth redirect URIs, allowed origins, Telegram settings and cookies.
3. Test sign-in on the new address.
4. Change `current` in `src/config/destinations.ts`.
5. Redirect the old address, and keep the redirect for at least a year.

MedTrack needs extra care: its installed web app and push subscriptions belong to the current origin, so users must subscribe again. Delete DNS records only for services confirmed to be shut down; a forgotten record can let someone else take over the subdomain.

## Boundaries

Every product keeps its own backend, database, authentication and deployment. Cookies must not be set for the parent domain.
