# Domain connection

**No domain has been bought, registered or checked for availability.** The addresses below are proposals. Tests make sure that the website never links to them.

| Address                | Intended use  | Today                     |
| ---------------------- | ------------- | ------------------------- |
| `wanger.com`           | This website  | Not deployed              |
| `architect.wanger.com` | Architect     | Public preview on Render  |
| `academy.wanger.com`   | Academy       | No hosted service         |
| `medtrack.wanger.com`  | MedTrack      | Offline, see the registry |
| `couples.wanger.com`   | Couples       | No confirmed address      |
| `hub.wanger.com`       | Hub           | No public interface       |
| `platform.wanger.com`  | Platform      | Nothing built             |
| `docs.wanger.com`      | Documentation | Nothing built             |
| `status.wanger.com`    | Status page   | Nothing built             |
| `api.wanger.com`       | Public API    | Nothing built             |

## Before buying

1. Check that the name is available, and what it costs to renew.
2. Check for conflicting trademarks.
3. Register it in an account the owner controls, with multi-factor authentication and transfer lock.

If another name is chosen, no code changes. Only `VITE_SITE_URL` depends on it.

## Connect this website

1. Add the domain to the Cloudflare Pages project and create the DNS record it asks for.
2. Choose one main address, with or without `www`, and redirect the other to it.
3. Set `VITE_SITE_URL` and `VITE_ALLOW_INDEXING=true` for Production, then rebuild.
4. Check the canonical links, `sitemap.xml` and `robots.txt`.
5. Enable DNSSEC. Add a CAA record for the certificate authorities in use.
6. If the domain sends no email, publish SPF `v=spf1 -all` and DMARC `p=reject`. Otherwise configure SPF, DKIM and DMARC for the mail provider.

`Strict-Transport-Security` covers only the website's own host. Add `includeSubDomains` only when every subdomain serves HTTPS, because it affects all products and is slow to undo.

## Move a product

Each move needs the owner's approval and is done in that product's own project.

1. Add the new address in the product's hosting while the old one keeps working.
2. Update its OAuth redirect URIs, allowed origins, Telegram settings and cookies.
3. Test sign-in on the new address.
4. Change `current` in `src/config/destinations.ts`.
5. Redirect the old address, and keep the redirect for at least a year.

MedTrack needs extra care: its installed web app and push subscriptions belong to the current origin, so users must subscribe again.

Delete DNS records of services that are shut down. A forgotten record can let someone else take over the subdomain.

## Boundaries

Every product keeps its own backend, database, authentication and deployment. Cookies must not be set for the parent domain.
