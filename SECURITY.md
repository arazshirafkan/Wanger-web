# Security policy

## Report a vulnerability

**A private reporting channel is not active yet.** GitHub private vulnerability reporting is off for this repository and there is no security mailbox. Until one exists:

1. Open an issue titled "Request for private security contact".
2. Do **not** describe the vulnerability in it. Issues are public.
3. A maintainer will arrange a private channel.

When you report, include where the problem is, how to reproduce it and what it could allow.

## Responsible disclosure

- Use test data. Do not access, change or publish other people's information.
- Do not disrupt a service or use social engineering.
- Give us reasonable time to fix the problem before you publish details.

There is no bug bounty, and no response time is promised yet.

## Scope

This policy covers this website and its build. Wanger products live in their own repositories; use the same process and name the product.

## Expectations for contributors

- Never commit secrets. Every `VITE_*` value is public.
- Do not add third-party scripts, analytics or inline code. The Content Security Policy blocks them on purpose.
- Keep `npm run audit` clean.

The current state is described in the [security review](docs/security/security-review.md).
