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

## Evidence for the current entries

Checked on 25 December 2026, reading public repositories only.

| Product   | Status         | Evidence                                                                                                                                                            |
| --------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Architect | In development | `wanger-architect` at `3868b6f`. The README says the application is not production-ready or generally available. The public preview page returned 200.              |
| MedTrack  | Beta           | `wanger-medtrack` at `d226b53`. Deployed with working Google sign-in. The README says not to enter real health information. The public page returned 200.           |
| Academy   | In development | `wanger-academy-engine` at `d01c683`, version 0.1.0, MIT licence. Local application, no hosted service.                                                             |
| Couples   | In development | `wanger-couples` at `eb7c8e3`. The privacy policy describes a published Mini App, but the repository contains no public address, so none is shown.                  |
| Hub       | In development | `mother_bot/hub` in `wanger-bot` at `2b7ae02`. Phases 0 and 1 are done; no public interface. The folder sits among unrelated bots, so the repository is not linked. |
| Platform  | Planned        | `wanger-platform` at `b8a4c51` contains only a title.                                                                                                               |

The product test suites were **not** run. "Built and tested" for the Hub repeats what its own documentation reports.

## Rules the tests enforce

- An access label exists exactly when there is an address, so a launch button cannot appear without a destination.
- Links are public `https` addresses without credentials.
- A planned product has no features and no address.
- Nothing links to the proposed domain.
- Both languages have the same structure.

## Update a product

1. Read its repository. Do not rely on memory.
2. Edit the file in both languages.
3. Set `lastVerified` to today and update the evidence table above.
4. Run `npm test`.

## Add a product

1. Add its id to `PRODUCT_DESTINATIONS`.
2. Create `src/content/products/<id>.ts` and add it to `index.ts`.
3. Update the list of names in `content.test.ts` and the paths in `e2e/fixtures.ts`.
