# Domain connection

The owner has registered **`wanger.uk`** with Cloudflare Registrar. The zone is active in the owner's Cloudflare-managed account, but the website is not deployed and no website DNS records have been created yet.

## Website addresses

| Address               | Intended use                      | Current state                                                            |
| --------------------- | --------------------------------- | ------------------------------------------------------------------------ |
| `wanger.uk`           | Main website and canonical origin | Registered; not connected to Pages                                       |
| `www.wanger.uk`       | Redirect to `https://wanger.uk`   | Not configured                                                           |
| `architect.wanger.uk` | Architect product                 | Proposed; keep its current hosting until a separately approved migration |
| `academy.wanger.uk`   | Academy product                   | Proposed; no hosting confirmed                                           |
| `medtrack.wanger.uk`  | MedTrack product                  | Proposed; service availability must be restored and verified first       |
| `couples.wanger.uk`   | Couples product                   | Proposed; no public address confirmed                                    |
| `hub.wanger.uk`       | Hub                               | Proposed; no public interface                                            |
| `platform.wanger.uk`  | Platform                          | Proposed; no public interface                                            |
| `docs.wanger.uk`      | Documentation                     | Proposed; not deployed                                                   |
| `status.wanger.uk`    | Status page                       | Proposed; not deployed                                                   |
| `api.wanger.uk`       | Public API                        | Proposed; no public API confirmed                                        |

Only the main website domain is selected for the first deployment. Product subdomains are proposals, not permission to move or expose a product. Each product keeps its own hosting, backend, database and authentication until its owner approves a migration.

## Cloudflare Pages settings

Create a Pages project from `arazshirafkan/Wanger-web`:

| Setting                | Value              |
| ---------------------- | ------------------ |
| Production branch      | `main`             |
| Framework preset       | None               |
| Build command          | `npm run build`    |
| Build output directory | `dist`             |
| Node.js                | Read from `.nvmrc` |

Add `wanger.uk` as the Pages custom domain. Add `www.wanger.uk` only as a redirect to the canonical root domain. Let Pages/Cloudflare create or validate the required DNS records; do not guess an origin IP or overwrite unrelated records.

Production variables:

- `VITE_SITE_URL=https://wanger.uk`
- `VITE_ALLOW_INDEXING=true`
- `VITE_CONTACT_EMAIL`: leave unset until a monitored mailbox exists.
- `VITE_SECURITY_EMAIL`: leave unset until a monitored security mailbox exists.

Keep preview deployments non-indexable. Never put secrets in `VITE_*` variables; they are public in the built website.

## Launch checks

1. Confirm the Pages deployment succeeds from `main`.
2. Connect `wanger.uk` and configure `www.wanger.uk` to redirect to it.
3. Confirm HTTPS and the canonical URL.
4. Check `/robots.txt`, `/sitemap.xml`, `/.well-known/security.txt` (only when a real security contact is configured), and the security headers.
5. Verify the home page and Persian routes return 200, and an unknown route returns 404.
6. Enable DNSSEC after confirming the registrar/zone configuration supports it. Add CAA only after confirming the certificate authority used by the active Pages certificate.
7. Do not publish mail DNS records until an actual mail provider is selected. If the domain will never send mail, configure an explicit SPF/DMARC policy after verifying there are no mail services to preserve.

Cloudflare zone settings currently have Full SSL, an active certificate, Always Use HTTPS enabled, and minimum TLS 1.2. The zone currently has no DNS records, including no MX, SPF, DKIM or DMARC records.

`Strict-Transport-Security` covers only the website's own host. Add `includeSubDomains` only when every subdomain serves HTTPS; it affects all products and is slow to undo.

## Move a product

Each product migration needs the owner's approval and is done in that product's own project.

1. Add the new address in the product's hosting while the old one keeps working.
2. Update its OAuth redirect URIs, allowed origins, Telegram settings and cookies.
3. Test sign-in on the new address.
4. Change `current` in `src/config/destinations.ts`.
5. Redirect the old address, and keep the redirect for at least a year.

MedTrack needs extra care: its installed web app and push subscriptions belong to the current origin, so users must subscribe again.

Delete DNS records only for services confirmed to be shut down. A forgotten record can let someone else take over the subdomain.

## Boundaries

Every product keeps its own backend, database, authentication and deployment. Cookies must not be set for the parent domain.
