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

| Product   | Status         | Commit and address                                                                                                      | Test result                                                                                                                                                           |
| --------- | -------------- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Architect | In development | `wanger-architect` `3868b6f`. The public address is a static preview page without the application.                      | Backend 239 passed, with simulated Google, Telegram, AI and storage. Proxy 8 passed. Frontend builds. Its browser tests were not run.                                 |
| MedTrack  | In development | `wanger-medtrack` `d226b53`. **The app does not load**, see below.                                                      | 40 unit tests and 6 database suites passed. The build works. Edge function tests were not run.                                                                        |
| Academy   | In development | `wanger-academy-engine` `d01c683`, version 0.1.0, MIT licence. Local application, no hosted service.                    | 672 passed, 1 failed, 2 skipped with the optional packages. The failure is an error message in `test_templates.py`. A real FFmpeg render and eSpeak NG speech worked. |
| Couples   | In development | `wanger-couples` `eb7c8e3`. The code holds placeholders instead of a database address, and no public address is listed. | No tests exist. The bot file compiles.                                                                                                                                |
| Hub       | In development | `mother_bot/hub` in `wanger-bot` `2b7ae02`. Not deployed. The folder sits among other bots, so it is not linked.        | 72 passed with PostgreSQL and Redis.                                                                                                                                  |
| Platform  | Planned        | `wanger-platform` `b8a4c51` contains only a title.                                                                      | Nothing to test.                                                                                                                                                      |

### MedTrack is unreachable

The repository was renamed to `Wanger-medtrack`, and GitHub Pages addresses are case-sensitive. `/wanger-medtrack/` returns 404. `/Wanger-medtrack/` returns 200, but the page stays blank because `base` in its `vite.config.ts` still points to the old path.

The owner can either rename the repository back, or change `base`, the Google and Supabase redirect addresses and `APP_ORIGIN`, and deploy again. After that: open the app, run `npm run check:links`, set `current` in `destinations.ts` and an `accessLabel`, and review the status again.

### Features

| Product   | Feature                              | Status         | Evidence and gap                                                                                            |
| --------- | ------------------------------------ | -------------- | ----------------------------------------------------------------------------------------------------------- |
| Architect | Calculators, projects                | Built          | Backend tests pass. There is no public sign-in.                                                             |
| Architect | Documents                            | In development | Tests pass. No durable storage is configured.                                                               |
| Architect | Browser and Telegram account         | In development | Tested against simulated providers only.                                                                    |
| Architect | AI assistance                        | In development | Off by default, no provider chosen, tested with a fake client.                                              |
| MedTrack  | Schedules, reminders                 | Built          | Unit and database tests pass. The app is unreachable. Delivery to a phone rests on the owner's own report.  |
| MedTrack  | Caregiver sharing                    | In development | Database rules are tested. The two-account test is open in its own documents.                               |
| MedTrack  | Reports, export, deletion            | In development | Code exists without automated tests. Live acceptance is open. The export leaves out document files.         |
| MedTrack  | iPhone alarms                        | In development | Swift code exists. Unsigned, unreleased, no device test.                                                    |
| Academy   | Research, scripts, subtitles, render | Available      | Public source with an install guide, passing tests, and a real FFmpeg render.                               |
| Academy   | Narration                            | Available      | English and Persian speech was generated with eSpeak NG. MBROLA voices need extra files. No natural voices. |
| Academy   | Image generation                     | In development | Needs the user's own ComfyUI. Not run with a model.                                                         |
| Academy   | YouTube publishing                   | In development | The live tests are skipped without an account.                                                              |
| Couples   | All except sign-in                   | In development | Code without tests. Anyone with the pairing code can read and write.                                        |
| Couples   | Personal sign-in                     | Planned        | No code.                                                                                                    |
| Hub       | Plans, services, health, audit       | Built          | Tests pass. Not deployed, awaiting the owner's review.                                                      |
| Hub       | Bot, support, payments, connections  | Planned        | Phases 2 to 9 of its plan have not started.                                                                 |

## Rules the tests enforce

- An access label exists exactly when there is an address, so a launch button cannot appear without a destination.
- Links are public `https` addresses without credentials.
- A planned product has no features and no address.
- An `available` feature needs a public address or an install guide, and an unreleased product must list what is unfinished.
- MedTrack always starts with the warning against real health information.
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
