# Security review

Date: 25 December 2026. Scope: this repository and its build output. This was a self-review during development, **not an independent audit or penetration test**.

## Attack surface

Static files only: no server code, accounts, database or uploads. Visitors can type into the product search and, when it is enabled, the contact form. Both stay in the browser.

## Checks

| Area                  | Result                                                                                                                                                                                                |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Known vulnerabilities | `npm audit`: 0                                                                                                                                                                                        |
| Package signatures    | `npm audit signatures`: passed                                                                                                                                                                        |
| Secrets               | Search of the files for keys, tokens and passwords: none found                                                                                                                                        |
| Script injection      | React escapes all text. Raw HTML is rejected by ESLint. Text in the document head is escaped and tested.                                                                                              |
| Links                 | Only public `https` addresses without credentials are rendered. New tabs use `noopener noreferrer`.                                                                                                   |
| Contact form          | Length limits; subject and body are encoded, so extra mail headers cannot be added. A browser test confirms that sending makes no request.                                                            |
| Configuration         | Invalid values stop the build.                                                                                                                                                                        |
| Third parties         | An end-to-end test confirms no request to another origin and no cookie.                                                                                                                               |
| Local preview server  | `scripts/serve.mjs` listens on this computer only. Tests cover path traversal, double and broken encoding, open redirects, other methods and headers on error answers. It is not a production server. |
| CI                    | Read-only token, actions pinned to commits, no secrets.                                                                                                                                               |

## Headers

Generated into `dist/_headers` by `src/seo/files.ts`. End-to-end tests run with these headers active, and fail on any console error, including a blocked resource.

- `Content-Security-Policy`: everything off by default, own files only, no inline code, no framing.
- `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and the cross-origin opener and resource policies.
- `Strict-Transport-Security` leaves out `includeSubDomains`, because it would affect every product.
- `Cross-Origin-Opener-Policy: same-origin` cuts the tie to a site that opens this one in a window. The website itself opens no popups and has no sign-in, and its outside links use `noopener`.
- `X-Robots-Tag: noindex` on every build that is not production.

The headers take effect only on a host that reads `_headers`, such as Cloudflare Pages. Another host needs the same rules in its own format.

### Limits of the Firefox tests

The `firefox-desktop` project sets `browser.tabs.remote.useCrossOriginOpenerPolicy` to `false`. With the policy on, Firefox moves each page to a new process, and Playwright then sometimes misses the load event of a page that did load ([Mozilla bug 1706353](https://bugzilla.mozilla.org/show_bug.cgi?id=1706353)). The setting exists only in the test browser. The site sends the same header to everyone, and `server.spec.ts` fails when it is missing or weaker.

What this leaves open: most Firefox tests run without that isolation. `isolation.spec.ts` runs in Firefox with normal settings, and checks the cut-off window and one path through the site. It does not repeat every page. When Playwright no longer needs the setting, remove it.

## Remaining risks

| Risk                                                 | Level  | Action                                                                                   |
| ---------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------- |
| No private channel for vulnerability reports         | Medium | Owner: follow the steps in [SECURITY.md](../../SECURITY.md#owner-open-a-private-channel) |
| Headers not yet checked on real hosting              | Low    | Check on the first deployment                                                            |
| `main` has no branch protection                      | Low    | Owner: require CI and a review                                                           |
| Compromised dependency                               | Low    | Lock file, weekly audit, Dependabot                                                      |
| Linked products have open security work of their own | Medium | Product pages show the limits first. Review again before each status change.             |

`security.txt` expires six months after each build by design. Rebuild at least twice a year.
