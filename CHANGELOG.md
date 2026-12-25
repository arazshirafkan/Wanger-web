# Changelog

This project follows [Keep a Changelog](https://keepachangelog.com) and [Semantic Versioning](https://semver.org).

## [Unreleased]

### Changed

- Every product feature now has its own status: available, built, in development or planned.
- Couples pages warn against private information first and state that anyone with the link can read and change a shared space.
- Search descriptions include the product status, and only a product that people can use is marked up as software.
- MedTrack is listed as in development, and its launch button is gone, because the app no longer loads at its public address.
- Product, platform, trust and legal texts no longer describe goals or untested code as finished.
- The contact form always shows the address, offers the message for copying and says that nothing has been sent yet.
- The local preview server refuses other methods and malformed paths, and redirects `.html` addresses like Cloudflare Pages.

### Added

- Browser tests in Firefox and WebKit, on every page, and tests of a build with production settings.
- `npm run check:links`, which also runs weekly in CI.

## [0.1.0] - 2026-12-25

First preview-ready version. Not deployed.

### Added

- Home, product directory, six product pages, platform, about, trust, updates, contact and legal pages.
- English and Persian with full right-to-left support.
- Typed product registry, checked against the product repositories on 25 December 2026.
- Static prerendering, page metadata, sitemap and robots generation.
- Security headers for Cloudflare Pages.
- Unit, integration, end-to-end and accessibility tests, and a CI workflow.

### Known limitations

- Legal pages are drafts.
- No contact or security mailbox is configured, so the contact form is hidden.
- The wordmark and icon are temporary.
