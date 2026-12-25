# Contributing

## Branches

- `main` stays releasable. Do not push to it directly or force-push it.
- Work on a short-lived branch: `feat/…`, `fix/…`, `docs/…` or `chore/…`.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org): `feat: add product filter`. Keep each commit to one topic.

## Pull requests

- Say what changed and why. Add screenshots in both languages for visual changes.
- CI must pass. Do not skip or weaken a test to make it pass.
- The owner approves and merges.

## Code

- TypeScript is strict. Avoid `any` and type assertions.
- Use the components in `src/components/ui` and the tokens in `src/styles/index.css`. New colours belong in the tokens.
- Use logical classes (`ms-`, `pe-`, `start-`, `text-start`), never left or right, so both directions work.
- No `style` attributes and no raw HTML. ESLint rejects both, because the Content Security Policy blocks inline styles.
- Links to other sites go through `ExternalLink`; internal links through `LocaleLink`.
- A new dependency needs a reason in the pull request.

## Text

- Every visible string exists in English and Persian. Tests fail when a key or translation is missing.
- State only what you can point to in a repository or a public page. See [content management](docs/content/content-management.md).

## Tests

| Change                          | Expected test                                       |
| ------------------------------- | --------------------------------------------------- |
| Logic in `lib`, `config`, `seo` | Unit test next to the code                          |
| Component or page behaviour     | Integration test in both languages where it matters |
| New page                        | Nothing to add: the browser tests find every page   |

Run `npm run check` and `npm run test:e2e` before you open a pull request.
