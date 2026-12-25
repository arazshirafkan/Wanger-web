# Design system

Tokens live in `src/styles/index.css`. Tailwind's own palette, type scale, radii and shadows are removed, so only these values can be used.

## Idea

The interface looks like a well-drawn plan: navy ground, thin rules, exact alignment and little decoration. The hero graphic is an elevation drawing of the ecosystem. Its column heights come from the product registry, so it stays true as products change.

## Colour

| Token                              | Use                                 |
| ---------------------------------- | ----------------------------------- |
| `navy-950`, `navy-900`             | Header, hero, page headers, footer  |
| `navy-800`, `navy-700`, `navy-600` | Surfaces, rules and borders on navy |
| `blue-600`                         | Actions and links on light surfaces |
| `blue-300`                         | Links, focus and highlights on navy |
| `white`, `paper`                   | Light surfaces                      |
| `ink`, `ink-muted`                 | Text on light surfaces              |
| `on-navy`, `on-navy-muted`         | Text on navy                        |
| `line`, `line-strong`              | Dividers; borders of controls       |
| `success`, `warning`, `danger`     | Status and messages only            |

axe checks text contrast on every page in CI. Status is always written in words, never shown by colour alone.

## Type

- **Instrument Sans** for English and **Vazirmatn** for Persian, both variable and self-hosted.
- Sizes: `xs`, `sm`, `base`, `lg`, `xl`, `2xl`, `3xl`, `display`. Headings are fluid.
- Persian has no letter spacing and more line height, set through `:lang(fa)`.

## Layout

- Spacing uses Tailwind's 4 px scale. `container-page` sets the page width and `section-y` the vertical rhythm.
- Breakpoints: `xs` 384, `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1600 px.
- Radii: `sm` 3, `md` 6, `lg` 10 px. Shadows: `raised`, `overlay`.
- Prefer lists with rules. Use a card only for something with its own image or controls.

## Components

| Need           | Component                                                    |
| -------------- | ------------------------------------------------------------ |
| Actions        | `Button`, or `buttonStyles()` on a link                      |
| Links          | `LocaleLink`, `ArrowLink`, `ExternalLink`                    |
| Inputs         | `Field`, which connects label, hint and error to any control |
| Page structure | `PageHeader`, `Section`, `PrincipleList`, `Breadcrumb`       |
| Messages       | `Alert`                                                      |
| Badge          | `StatusBadge`                                                |
| Card, row      | `ProductFeatureCard`, `ProductRow`                           |
| Dialog         | `Modal`, built on the native `dialog` element                |
| Loading        | Progress bar in `Layout` during navigation                   |
| Empty, error   | `EmptyState`, `RouteError`, `NotFoundPage`                   |

## Direction

Use logical properties. Icons that point somewhere get `icon-directional`, which mirrors them in Persian. The wordmark stays left to right.

## Motion

Only colour, shadow and the loading bar move. `prefers-reduced-motion` turns this off.

## Wordmark: temporary

No approved logo was found in any Wanger repository. The site uses the name set in Instrument Sans, and a plain "W" as its icon. **Neither is an official logo.** To replace them, change `Wordmark.tsx` and `public/favicon.svg`, then run `node scripts/social-images.mjs`.

## Screenshots

The product images show the public Architect preview and MedTrack sign-in page, captured on 25 December 2026 at 1280 × 800. MedTrack's caption says that this was before its address changed. They contain no user data. The owner has not formally approved them.
