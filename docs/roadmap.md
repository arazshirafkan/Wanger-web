# Roadmap

No dates are promised here. Checked items are backed by repository or Cloudflare configuration evidence; runtime checks are tracked separately.

## Before an official launch

Needs the owner, most urgent first:

- [ ] Make MedTrack reachable again: [cause and steps](architecture/product-registry.md#medtrack-is-unreachable)
- [ ] Private vulnerability reporting: [steps](../SECURITY.md#owner-open-a-private-channel)
- [ ] Protect `main`: require a pull request and successful CI checks
- [ ] Legal details and legal review: [list](content/content-management.md#legal-pages)
- [ ] A monitored contact mailbox and security mailbox
- [ ] Approved logo, icon and product screenshots
- [x] Register `wanger.uk` with Cloudflare
- [x] Deploy the production website to Cloudflare Worker `wanger-web`
- [x] Attach `wanger.uk` and `www.wanger.uk` to the production Worker
- [x] Configure the `www` to apex HTTP 301 redirect
- [x] Enable Always Use HTTPS
- [ ] Pass the live production smoke check for canonical URL, indexing directives, sitemap, security headers and 404 behavior
- [ ] A public address for Couples, or confirmation that there is none yet. It needs personal sign-in before it is promoted
- [ ] The name of the hosting provider and mailbox retention times, for the Privacy Policy
- [ ] A native Persian reader's review

## Manual checks

These require real devices or human review; browser emulation is not a substitute:

- [ ] A real iPhone and a real Android phone
- [ ] VoiceOver on macOS and iOS, TalkBack on Android, NVDA on Windows
- [ ] The contact form with a real email app, once a mailbox exists
- [ ] Check on the real host whether it adds cookies, and update the Cookie Policy
- [ ] Review legal copy and Persian wording in both languages

## Later

- Documentation and status pages, when there is something to document and monitor
- Search across updates, when there are enough of them
- Wanger ID: [requirements](architecture/overview.md#future-wanger-id)
