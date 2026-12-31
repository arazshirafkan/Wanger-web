# Product registry

Products are defined once, in `src/content/products/`. The type is in `types.ts`. Every list, card, diagram, page title and footer link reads from it.

Addresses are separate, in `src/config/destinations.ts`, so a product can move without touching its description.

## Status

| Status           | Use it when                                    |
| ---------------- | ---------------------------------------------- |
| `planned`        | Nothing usable exists.                         |
| `in-development` | Software exists but is not open to the public. |
| `beta`           | The public can use it, with known gaps.        |
| `live`           | Released and supported.                        |
| `maintenance`    | Released, temporarily limited.                 |

A status needs evidence in the product's repository. If the evidence is unclear, choose the lower status.

## Feature status

Every feature has its own status, shown on the product page.

| Status           | Shown as                      | Use it when                                                       |
| ---------------- | ----------------------------- | ----------------------------------------------------------------- |
| `available`      | Available now                 | Anyone can use it today, and it was seen to work.                 |
| `built`          | Built, not open to the public | Written and covered by passing tests, but not publicly reachable. |
| `in-development` | In development                | Partly written, or not proven under real conditions.              |
| `planned`        | Planned                       | Nothing usable exists.                                            |

## Evidence for the current entries

Checked on 25 December 2026. The product repositories were read, copied and tested outside of them; nothing in them was changed.

| Product   | Status         | Commit and address                                                                                                      | Test result                                                                                                                                                                |
| --------- | -------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Architect | In development | `wanger-architect` `3868b6f`. The public address is a static preview page without the application.                      | Backend 239 passed, with simulated Google, Telegram, AI and storage. Proxy 8 passed. Frontend builds. Its browser tests were not run.                                      |
| MedTrack  | In development | `wanger-medtrack` `d226b53`. **The app does not load**, see below.                                                      | 40 unit tests and 6 database suites passed. The build works. Edge function tests were not run.                                                                             |
| Academy   | In development | `wanger-academy-engine` `d01c683`, version 0.1.0, MIT licence. Local application, no hosted service.                    | 672 passed, 1 failed, 2 skipped with the optional packages. The failure is explained [below](#the-failing-academy-test). A real FFmpeg render and eSpeak NG speech worked. |
| Couples   | In development | `wanger-couples` `eb7c8e3`. The code holds placeholders instead of a database address, and no public address is listed. | No tests exist. The bot file compiles.                                                                                                                                     |
| Hub       | In development | `mother_bot/hub` in `wanger-bot` `2b7ae02`. Not deployed. The folder sits among other bots, so it is not linked.        | 72 passed with PostgreSQL and Redis.                                                                                                                                       |
| Platform  | In development | `Wanger-platform` `c167047`; FastAPI service, dashboard, OpenAPI and SDKs.                                              | CI and CodeQL passed before merge. Not deployed; no product connected; no real payment processing.                                                                         |

### MedTrack is unreachable

The repository was renamed to `Wanger-medtrack`, and GitHub Pages addresses are case-sensitive. `/wanger-medtrack/` returns 404. `/Wanger-medtrack/` returns 200, but the page stays blank because `base` in its `vite.config.ts` still points to the old path.

### The failing Academy test

The existing details below remain unchanged.
