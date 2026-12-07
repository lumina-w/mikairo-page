# Mi Kairo Landing Page

Mi Kairo Landing Page: marketing site of the Mi Kairo habit tracker.

[![CI](https://github.com/lumina-w/mikairo-page/actions/workflows/ci.yml/badge.svg?branch=dev)](https://github.com/lumina-w/mikairo-page/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Proprietary-blue)](/LICENSE)

## Contents

<!-- toc -->
- [Overview](#overview)
- [Environments](#environments)
- [Stack](#stack)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [Deployment](#deployment)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)
<!-- tocstop -->

## Overview

The public landing page of **Mi Kairo**, the habit tracking PWA by Lúmina W.
It is in the build phase: home, privacy, terms, Habeas Data and 404, in
Spanish and English, built from the owner's design.

- Explains the product, answers objections (offline, calendar, privacy) and
  sends visitors to the waitlist form; the app is not open to the public yet.
- Offers a WhatsApp contact with Lúmina W with a prefilled message.
- No concrete prices: the copy only mentions a special launch price for the
  waitlist.
- Hosts the legal pages: privacy policy and Habeas Data authorization (Law
  1581 of 2012, GDPR-ready) and terms of service, in Spanish and English.
- Never calls the Mikairo API from the browser and stores no personal data on
  the landing: the waitlist submits directly to Lúmina OS, analytics (GA4)
  only loads after cookie consent, and public catalog data
  (`/api/v1/public/*`) is fetched at build time when `CATALOG_API_URL` is
  configured (falling back to local copy).

| Repository | Relationship |
|---|---|
| [`mikairo-docs`](https://github.com/lumina-w/mikairo-docs) | Product scope, variables, privacy requirements and ADRs |
| [`mikairo-back`](https://github.com/lumina-w/mikairo-back) | Public catalog fetched at build time |
| [`mikairo-front`](https://github.com/lumina-w/mikairo-front) | The PWA the header login opens |

## Environments

| Environment | URL | Deployed from |
|---|---|---|
| `dev` | Vercel preview of each pull request | Pull request branches |
| `stg` | `https://www-stg.mikairo.co` | `stg` |
| `prod` | `https://mikairo.co` | `main` |

Hostnames follow the Environment Standard of
`lumina-w/engineering-standards` and the domains of
`mikairo-docs/docs/VARIABLES.md`.

## Stack

| Layer | Technology | Version |
|---|---|---|
| Language | TypeScript | 6 |
| Runtime | Node.js, pinned in `.nvmrc` and `engines` | 22 |
| Framework | Astro, `static` output, no UI framework, no adapter | 7 |
| Components | Atomic design: atoms, molecules, organisms, templates | |
| Styling | Scoped CSS per component on design tokens (`src/styles/tokens.css`) | |
| Icons | Local Lucide geometry in `src/utils/icons.ts` | |
| Fonts | Inter, Plus Jakarta Sans, JetBrains Mono, self-hosted in `public/fonts/` | |
| SEO | `@astrojs/sitemap`, JSON-LD, `robots.txt`, `llms.txt` | 3 (sitemap) |
| Package manager | pnpm (`packageManager` field) | 11 |
| Tests | Vitest (unit), Playwright (E2E), Lighthouse CI | 5 (Vitest), 1 (Playwright) |
| Hosting | Vercel, static build, security headers and CSP in `vercel.json` | |

Same stack as the TerraCore landing (`terracore-page`) except Tailwind and
astro-icon, by decision.

## Getting started

Prerequisites: Node.js 22 and pnpm 11.

1. Clone the repository and install the dependencies.
2. Copy `.env.example` to `.env.local` if you need values other than the
   production fallbacks of `src/utils/constants.ts`.
3. Start the dev server.

Every command (install, tests, lint, build, run) is in
[`AGENTS.md`, Commands](/AGENTS.md#commands).

## Configuration

The full list, with example values, is in [`.env.example`](/.env.example);
what each variable does is in
[docs/architecture.md](/docs/architecture.md#environment-variables).

- The waitlist needs `PUBLIC_LEAD_API_URL`, `PUBLIC_LEAD_SITE_ORIGIN`,
  `PUBLIC_TURNSTILE_SITE_KEY` and `PUBLIC_TURNSTILE_SCRIPT_URL` in
  Production. Local and Preview builds cannot submit.
- `CATALOG_API_URL` is build time only and never reaches the client.

## Deployment

A merge into `dev` runs CI; the daily promotion to `stg` deploys the staging
landing, and the owner's merge into `main` deploys production on Vercel. The
flow is in [`.claude/shared-git-flow.md`](/.claude/shared-git-flow.md).

## Documentation

Landing-specific documents only. Everything product-wide is in
[`mikairo-docs`](https://github.com/lumina-w/mikairo-docs).

| Document | Content |
|---|---|
| [`docs/architecture.md`](/docs/architecture.md) | Stack, layout, rendering, deployment, constraints |
| [`docs/content-structure.md`](/docs/content-structure.md) | Sections and the goal of each one (no final copy, no design) |
| [`docs/seo.md`](/docs/seo.md) | Metadata, structured data, sitemap, performance targets |
| [`docs/i18n.md`](/docs/i18n.md) | Localized routes and content |
| [`docs/ROADMAP.md`](/docs/ROADMAP.md) | Landing part of the roadmap |
| [`docs/checkpoints/`](/docs/checkpoints/) | Landing part of each dated checkpoint |
| [`docs/adr/`](/docs/adr/) | Index of the ADRs that affect this repository |

Product-wide values (name, domains, contact, WhatsApp):
`mikairo-docs/docs/VARIABLES.md`. Agents: [`AGENTS.md`](/AGENTS.md) and
[`CLAUDE.md`](/CLAUDE.md).

## Contributing

See [CONTRIBUTING.md](/CONTRIBUTING.md).

## Security

Report vulnerabilities privately as [SECURITY.md](/SECURITY.md) explains,
never in a public issue.

## License

Proprietary: all rights reserved by Lúmina W. See [LICENSE](/LICENSE).
