# Roadmap

No dates are promised here.

## Before an official launch

Needs the owner, most urgent first:

- [ ] Make MedTrack reachable again: [cause and steps](architecture/product-registry.md#medtrack-is-unreachable)
- [ ] Private vulnerability reporting: [steps](../SECURITY.md#owner-open-a-private-channel)
- [ ] Protect `main`: Settings → Rules → Rulesets, require a pull request and the CI checks
- [ ] Legal details and legal review: [list](content/content-management.md#legal-pages)
- [ ] A monitored contact mailbox and security mailbox
- [ ] Approved logo, icon and product screenshots
- [x] Register the production domain `wanger.uk` with Cloudflare
- [ ] Create the Cloudflare Pages project and connect `wanger.uk`
- [ ] A public address for Couples, or confirmation that there is none yet. It needs personal sign-in before it is promoted
- [ ] The name of the hosting provider and mailbox retention times, for the Privacy Policy
- [ ] A native Persian reader's review

Then:

- [ ] First preview deployment, with [these checks](deployment/cloudflare-pages.md#check-a-deployment)
- [ ] Check on the real host whether it adds cookies, and update the Cookie Policy

Manual checks that nobody has done yet, in both languages:

- [ ] A real iPhone and a real Android phone. The mobile tests are emulations
- [ ] VoiceOver on macOS and iOS, TalkBack on Android, NVDA on Windows
- [ ] The contact form with a real email app, once a mailbox exists

## Later

- Documentation and status pages, when there is something to document and monitor
- Search across updates, when there are enough of them
- Wanger ID: [requirements](architecture/overview.md#future-wanger-id)
