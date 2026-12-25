# Security policy

## Report a vulnerability

**There is no private reporting channel yet.** GitHub private vulnerability reporting has not been set up for this repository and there is no security mailbox. Until one exists:

1. Open an issue titled "Request for private security contact".
2. Do **not** describe the vulnerability in it. Issues are public.
3. Wait for a private channel before you share details. We cannot promise when a maintainer will answer.

When you report privately, include where the problem is, how to reproduce it and what it could allow.

## Responsible disclosure

- Use test data. Do not access, change or publish other people's information.
- Do not disrupt a service or use social engineering.
- Give us reasonable time to fix the problem before you publish details.

This policy does not give permission to test services that other companies run.

There is no bug bounty, and no response time is promised.

## Owner: open a private channel

1. On GitHub, open this repository and choose **Settings**.
2. Open **Advanced Security** (called **Code security** in some accounts).
3. Next to **Private vulnerability reporting**, choose **Enable**.
4. Check that the **Security** tab now offers **Report a vulnerability**.
5. Replace the first section of this file and the text under `trust.reportPending…` in both locale files.

A mailbox is a second option. Set `VITE_SECURITY_EMAIL` only when someone reads it. The build then shows the address and publishes `/.well-known/security.txt`. Without a verified address, no such file is created.

## Scope

This policy covers this website and its build. Wanger products live in their own repositories; use the same process and name the product.

## Expectations for contributors

- Never commit secrets. Every `VITE_*` value is public.
- Do not add third-party scripts, analytics or inline code. The Content Security Policy blocks them on purpose.
- Keep `npm run audit` clean.

The current state is described in the [security review](docs/security/security-review.md).
