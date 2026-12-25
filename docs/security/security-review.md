# Security review

Date: 25 December 2026. Scope: this repository and its build output. This was a self-review during development, **not an independent audit or penetration test**.

## Attack surface

Static files only: no server code, accounts, database or uploads. Visitors can type into the product search and, when it is enabled, the contact form. Both stay in the browser.

## Checks

| Area                  | Result                                                                                                   |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| Known vulnerabilities | `npm audit`: 0                                                                                           |
| Package signatures    | `npm audit signatures`: passed                                                                           |
| Secrets               | Search of the files for keys, tokens and passwords: none found                                           |
| Script injection      | React escapes all text. Raw HTML is rejected by ESLint. Text in the document head is escaped and tested. |
| Links                 | Only public `https` addresses without credentials are rendered. New tabs use `noopener noreferrer`.      |
| Contact form          | Length limits; subject and body are encoded, so extra mail headers cannot be added. Tested.              |
| Configuration         | Invalid values stop the build.                                                                           |
| Third parties         | An end-to-end test confirms no request to another origin and no cookie.                                  |
| CI                    | Read-only token, actions pinned to commits, no secrets.                                                  |

## Headers

Generated into `dist/_headers` by `src/seo/files.ts`. End-to-end tests run with these headers active.

- `Content-Security-Policy`: everything off by default, own files only, no inline code, no framing.
- `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and the cross-origin opener and resource policies.
- `X-Robots-Tag: noindex` on every build that is not production.

They take effect only on a host that reads `_headers`, such as Cloudflare Pages. Another host needs the same rules in its own format.

## Remaining risks

| Risk                                                 | Level  | Action                                                                                 |
| ---------------------------------------------------- | ------ | -------------------------------------------------------------------------------------- |
| No private channel for vulnerability reports         | Medium | Owner: enable private vulnerability reporting on GitHub, and set `VITE_SECURITY_EMAIL` |
| Headers not yet checked on real hosting              | Low    | Check on the first deployment                                                          |
| `main` may have no branch protection                 | Low    | Owner: require CI and a review                                                         |
| Compromised dependency                               | Low    | Lock file, weekly audit, Dependabot                                                    |
| Linked products have open security work of their own | Medium | Product pages show the limits first. Review again before each status change.           |

`security.txt` expires six months after each build by design. Rebuild at least twice a year.
