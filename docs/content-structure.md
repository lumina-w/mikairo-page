# Content structure

Last updated: 09-11-2026

Sections of the landing in order, and the goal of each one. No final copy and
no visual design: both come from the owner. Every claim must be true of the
MVP (`kairo-docs/docs/product/mvp-scope.md`); nothing from Phase 2 or later
appears as available. Each section exists in `es` and `en`.

## Home page

| # | Section | Goal | Content it must cover | Primary action |
|---|---|---|---|---|
| 1 | Header | Orientation and access | Product name (`PUBLIC_APP_NAME`), anchors to sections, language switch, login link | Sign up |
| 2 | Hero | Say what the product is in one look | Build good habits and quit bad ones, measured honestly; works on phone and desktop; works offline | Sign up |
| 3 | Problem | Make the visitor recognize the pain | Streaks that die on one bad day, plans in the calendar disconnected from what was done, apps that need a connection to log | Scroll |
| 4 | How it works | Explain the model in three or four steps | Create categories and habits (or import a CSV); set a minimum and a target; log or run a focus session; watch streaks, milestones and the weekly report | Sign up |
| 5 | Positive and negative habits | Show both modes | Minimum and target for habits to build; clean days and relapses for habits to quit; archive after 30 compliant periods | None |
| 6 | Calendar and focus sessions | Present the differentiator | Read-only Google Calendar link, sessions attached to the block in progress, only real focus minutes count, planned versus logged | Sign up |
| 7 | Dashboard and weekly report | Show measurement | Indicators, charts, heatmap, weekly report against each minimum, week header | None |
| 8 | Offline | Remove the connectivity objection | Logging and sessions work without a connection and sync later | None |
| 9 | Gentle gamification | Motivation without pressure | Coins for compliance, streak freeze, milestones at 7 to 365 days; no leaderboards | None |
| 10 | Privacy and security | Remove the trust objection | Data isolated per account, calendar read-only and revocable, export and delete anytime, Law 1581 and GDPR-ready; link to the privacy policy | Read policy |
| 11 | Install | Explain the PWA | How to install on Android, desktop and iOS; the iOS notification limits stated plainly | Sign up |
| 12 | FAQ | Answer the rest | Price status (free during the MVP if the owner confirms), languages, devices, iOS limits, which calendars, import, data deletion | None |
| 13 | Final call to action | Close | One sentence of value and the button | Sign up |
| 14 | Footer | Legal and contact | Legal pages, support mailbox, company name, language switch | None |

Open item: pricing. The MVP has no paid plans (Phase 3+); the FAQ wording
about cost waits for the owner's decision.

## Legal pages

| Page | Goal | Source of requirements |
|---|---|---|
| Privacy policy | Data processing policy with the content Decree 1377 of 2013 requires, GDPR-ready | `kairo-docs/docs/privacy/privacy-requirements.md` |
| Habeas Data authorization | The authorization text shown at registration, including the separate sensitive data consent | Same |
| Terms of service | Conditions of use | Owner and lawyer |
| 404 | Recover lost visitors | None |

Legal texts are written by the owner and reviewed by a lawyer before launch;
the Spanish version is binding for Colombian users unless the lawyer decides
otherwise.

## Content rules

- Every section's data lives in one typed module per locale
  (`src/content/es.ts`, `src/content/en.ts`); the FAQ JSON-LD reads the same
  data as the visible FAQ.
- No testimonials, metrics or logos until they are real.
- No em dash in any string; sentence case; plain words.
- Screenshots only of the real product, once it exists.
