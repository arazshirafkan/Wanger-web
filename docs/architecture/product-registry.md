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
| Platform  | In development | `Wanger-platform` `c167047` contains the ten-module FastAPI service, dashboard, OpenAPI contract and Python/TypeScript SDKs. Checked 31 December 2026. | CI and CodeQL passed on the integration work before the final merge. The service is not deployed; no product is connected and payment processing is not implemented. |

### MedTrack is unreachable

The repository was renamed to `Wanger-medtrack`, and GitHub Pages addresses are case-sensitive. `/wanger-medtrack/` returns 404. `/Wanger-medtrack/` returns 200, but the page stays blank because `base` in its `vite.config.ts` still points to the old path.

Verified on 25 December 2026:

| Check                | Result                                                                                                                                                            |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repository           | `arazshirafkan/Wanger-medtrack`, public, `main` at `d226b53`                                                                                                      |
| GitHub Pages         | Deployed by `deploy.yml` from `main`; the files date from 23 December 2026, before the address broke                                                              |
| Asset paths          | All four scripts and styles are requested from `/wanger-medtrack/assets/…` and return 404                                                                         |
| Google sign-in start | Supabase answers with a redirect to Google, and the callback is `https://qjuqhticwgpmpcibtxam.supabase.co/auth/v1/callback`, as documented                        |
| Return after sign-in | `src/auth/AuthProvider.tsx` always sends people to the old address, which returns 404                                                                             |
| Not visible here     | The Site URL and redirect allowlist in the Supabase dashboard, and the Google publishing status, last recorded as "Testing". The owner has to look at these three |

Both fixes below were built from a copy and opened in a browser. Each one showed the sign-in screen, with no missing file. Sign-in itself was not tried.

**Fix A, recommended: rename the repository back to `wanger-medtrack`.** Every address in the code, Supabase and the iPhone app then matches again. Run the "Deploy GitHub Pages" workflow once afterwards. This website then needs the lowercase privacy address in `src/content/products/medtrack.ts`.

**Fix B: keep the new name.** Change `/wanger-medtrack` to `/Wanger-medtrack` in:

1. `vite.config.ts`, line 6: `base`
2. `src/auth/AuthProvider.tsx`, line 6: `PRODUCTION_APP_URL`
3. `supabase/functions/process-reminders/index.ts`, line 279, or set the `APP_BASE_URL` secret, then deploy the function
4. `native/ios/MedTrackAlarmPlugin.swift`, line 15, and `native/ios/MedTrackApp.swift`, lines 49 and 123
5. `public/privacy.html`, `README.md` and `docs/security/GOOGLE_OAUTH_SETUP.md`
6. Supabase dashboard → Authentication → URL Configuration: Site URL and redirect allowlist

Leave these alone: `APP_ORIGIN` and Google's JavaScript origin have no path, Google's redirect address belongs to Supabase, and `wanger-medtrack://` is the iPhone app's own scheme. People who installed the app or allowed reminders must do so again, because the service worker belongs to the old path.

**Before the button returns here:** open the app, complete a Google sign-in and a reload, run `npm run check:links`, then set `current` in `destinations.ts` and an `accessLabel`, and review the status again.

### The failing Academy test

`tests/test_templates.py::test_template_workflow_rejects_out_of_order_completion_and_bad_channel_values` expects the text "not found" when one workspace asks for another workspace's project. The code refuses the request correctly, with the text "project has no template configuration".

- The product works: access is refused, and only the wording differs. It is a wrong expectation in the test.
- It is not a regression. The test and the message were added in the same commit, `6abc8f8`, and never matched.
- It is not caused by the environment. It fails every time it runs, also on its own.
- The project's CI does not show it. `test_templates.py` skips itself without FastAPI. The main CI job does not install FastAPI, and the web job runs three other files. With the main job's packages: 631 passed, 29 skipped, and this file is among the skipped ones.

The Academy repository was not changed. Its owner should correct the expected text and add `tests/test_templates.py` to the web job. The website does not mention templates or workflow stages, so no text here depends on it.

### Features

| Product   | Feature                              | Status         | Evidence and gap                                                                                                 |
| --------- | ------------------------------------ | -------------- | ---------------------------------------------------------------------------------------------------------------- |
| Architect | Calculators, projects                | Built          | Backend tests pass. There is no public sign-in.                                                                  |
| Architect | Documents                            | In development | Tests pass. No durable storage is configured.                                                                    |
| Architect | Browser and Telegram account         | In development | Tested against simulated providers only.                                                                         |
| Architect | AI assistance                        | In development | Off by default, no provider chosen, tested with a fake client.                                                   |
| MedTrack  | Schedules, reminders                 | Built          | Unit and database tests pass. The app is unreachable. Delivery to a phone rests on the owner's own report.       |
| MedTrack  | Caregiver sharing                    | In development | Database rules are tested. The two-account test is open in its own documents.                                    |
| MedTrack  | Reports, export, deletion            | In development | Code exists without automated tests. Live acceptance is open. The export leaves out document files.              |
| MedTrack  | iPhone alarms                        | In development | Swift code exists. Unsigned, unreleased, no device test.                                                         |
| Academy   | Research, scripts, subtitles, render | Available      | Public source with an install guide, passing tests, and a real FFmpeg render.                                    |
| Academy   | Narration                            | Available      | English and Persian speech was generated with eSpeak NG. MBROLA voices need extra files. No natural voices.      |
| Academy   | Image generation                     | In development | Needs the user's own ComfyUI. Not run with a model.                                                              |
| Academy   | YouTube publishing                   | In development | The live tests are skipped without an account.                                                                   |
| Couples   | All except sign-in                   | In development | Code without tests. The database policy checks only the shared code, so anyone with the link can read and write. |
| Couples   | Personal sign-in                     | Planned        | No code.                                                                                                         |
| Hub       | Plans, services, health, audit       | Built          | Tests pass. Not deployed, awaiting the owner's review.                                                           |
| Hub       | Bot, support, payments, connections  | Planned        | Phases 2 to 9 of its plan have not started.                                                                      |

## Rules the tests enforce

- An access label exists exactly when there is an address, so a launch button cannot appear without a destination.
- Links are public `https` addresses without credentials.
- A planned product has no features and no address.
- An `available` feature needs a public address or an install guide, and an unreleased product must list what is unfinished.
- MedTrack always starts with the warning against real health information, and Couples with the one against private information.
- Home, directory, product page and metadata show the same status, and nothing links to a Couples or MedTrack app.
- Nothing links to the proposed domain.
- Both languages have the same structure.

## Update a product

1. Read its repository and run its tests. A README alone is not evidence.
2. Edit the file in both languages.
3. Set `lastVerified` to today and update the evidence table above.
4. Run `npm test`, then `npm run build` and `npm run check:links`.

## Add a product

1. Add its id to `PRODUCT_DESTINATIONS`.
2. Create `src/content/products/<id>.ts` and add it to `index.ts`.
3. Update the list of names in `content.test.ts`. The browser tests find the new pages themselves.
