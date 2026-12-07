# Security policy: mikairo-page

## Contents

<!-- toc -->
- [Reporting a vulnerability](#reporting-a-vulnerability)
- [Scope](#scope)
- [Supported versions](#supported-versions)
- [What to expect](#what-to-expect)
- [Safe harbor](#safe-harbor)
- [Principles](#principles)
<!-- tocstop -->

## Reporting a vulnerability

Report it privately through
[GitHub private vulnerability reporting](https://github.com/lumina-w/mikairo-page/security/advisories/new).
Do not open a public issue, pull request or discussion about it.

Include what is affected, how to reproduce it and what an attacker could do
with it. A working proof of concept helps; keep it to what is needed to show
the problem.

## Scope

In scope:

- The code on the default branch of this repository.
- The landing it serves: `https://mikairo.co` and `https://www-stg.mikairo.co`.
- Script injection, open redirects or a CSP weakness.
- The OS waitlist endpoint: injection, enumeration of registered emails, spam,
  bypass of the honeypot or the consent requirement.
- Secrets or private values in the bundle or the git history.
- Third-party scripts loaded without the consent the privacy policy requires.

Out of scope:

- Third-party services and libraries (report those to their maintainers).
- Social engineering, physical attacks and denial of service.
- Output of automated scanners without a working proof.

## Supported versions

Only what is deployed from the latest release is supported.

## What to expect

- Acknowledgement within 3 business days.
- A first assessment, with severity and next steps, within 10 business days.
- Fixes within the vulnerability targets of the Lúmina W Engineering
  Standard, and a note in the advisory once released.

Days and times are in Colombia time (`America/Bogota`, UTC-5).

## Safe harbor

Good-faith research that stays within the scope above, avoids privacy
violations and service disruption, and is reported privately will not be
pursued.

## Principles

- Static output; the waitlist submits to Lúmina OS, where the challenge is
  verified and the lead is stored.
- Only `PUBLIC_*` variables reach the client; `.env` is never committed.
- Security headers and a strict CSP in `vercel.json`.
- Secret scanning (gitleaks) and dependency audits (`pnpm audit`) in CI.

Product-wide requirements: `mikairo-docs/docs/security/`.
