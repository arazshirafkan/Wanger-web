# Cloudflare Pages

The build is ready for Cloudflare Pages. **Nothing has been deployed**, and no account is connected.

## Settings

| Setting          | Value              |
| ---------------- | ------------------ |
| Framework preset | None               |
| Build command    | `npm run build`    |
| Output directory | `dist`             |
| Node version     | Read from `.nvmrc` |

Do not add a `_redirects` rule that sends everything to `index.html`. Every page is a real file, and unknown addresses must return 404.

## Variables

All are optional and public. None may contain a secret.

| Variable              | Preview | Production          |
| --------------------- | ------- | ------------------- |
| `VITE_SITE_URL`       | empty   | the final origin    |
| `VITE_ALLOW_INDEXING` | empty   | `true`              |
| `VITE_CONTACT_EMAIL`  | empty   | a monitored mailbox |
| `VITE_SECURITY_EMAIL` | empty   | a monitored mailbox |

Set production values only in the Production environment, so previews stay out of search engines. A wrong value stops the build.

## What the build provides

- `_headers` with the security and cache rules.
- `404.html` and `fa/404.html`; Pages serves the nearest one with status 404.
- `robots.txt`; also `sitemap.xml` and `.well-known/security.txt` when configured.

## Check a deployment

```bash
curl -I https://<deployment>/              # Content-Security-Policy present; X-Robots-Tag on previews
curl -I https://<deployment>/fa/products   # 200, no redirect
curl -I https://<deployment>/nope          # 404
```

`npm run preview` imitates these rules locally. It is an approximation, so repeat the checks on the first real deployment.

Leave Cloudflare Web Analytics, Rocket Loader and Email Obfuscation off. They inject scripts, which the Content Security Policy blocks and the privacy policy rules out.

## Rollback

Choose an earlier deployment in the Pages dashboard and roll back to it. There is no data to migrate.
