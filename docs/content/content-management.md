# Managing content

| Content                 | File                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------ |
| Interface and page text | `src/i18n/locales/en.json` and `fa.json`                                             |
| Products                | `src/content/products/`, see [product registry](../architecture/product-registry.md) |
| Updates                 | `src/content/updates.ts`                                                             |
| Legal pages             | `src/content/legal/index.ts`                                                         |

Always change both languages together, then run `npm test`.

## Rules for claims

- Write only what a repository or public page shows today. Say "planned" for anything else.
- Never add customer numbers, awards, partners, certifications, testimonials or company details without proof.
- Put a product's limits before its access link.

## Persian

- Use a half-space where needed («می‌شود»), Persian «ی» and «ک», and Persian digits.
- Keep product names and technical names in Latin letters.
- Translate the meaning, not the sentence structure.
- A native reader should review the text before launch.

## Add an update

Add an entry to `updates.ts` with a unique `slug`, a `type`, an ISO `date` and both languages. Types are `announcement`, `product-update`, `technical-article` and `release-notes`. The page, list entry and sitemap entry follow automatically.

## Contact

`VITE_CONTACT_EMAIL` turns on the contact form. The form asks the browser to open the visitor's own email app. The website cannot know whether that worked or whether the message was sent, so the text must never say that it was. The address stays visible, and the message can be copied. Without the setting, the page explains that no address exists.

Set it only to a mailbox that somebody reads. A form that sends from the website itself would need a backend, spam protection and a privacy review.

## Legal pages

The three documents are drafts and say so on the page. These need the owner or a lawyer:

- Legal name, form and address of the operator.
- Contact for privacy requests, and a data protection contact if the law requires one.
- Hosting provider, its role, log retention and data locations.
- Which laws apply, given visitors from several countries.
- Liability, governing law and place of jurisdiction.
- Minimum age, if the products need one.
- Whether the Persian or English text prevails.

After the review, remove the draft notice in `LegalPage.tsx` and update the `updated` dates.
