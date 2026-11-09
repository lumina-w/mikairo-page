# Content structure

Last updated: 09-11-2026

Sections of the landing in order, and the goal of each one. No final copy and
no visual design: both come from the owner, and the landing is not built until
the visual design is delivered. Every claim must be true of the MVP
(`kairo-docs/docs/product/mvp-scope.md`); nothing from Phase 2 or later appears
as available. Each section exists in `es` and `en`.

The landing has two conversion paths and no pricing:

- **Waitlist form**: the primary action on the page. The app is not open to the
  public yet, so there is no sign-up link.
- **WhatsApp contact**: a link to the Lúmina W WhatsApp (`CONTACT_WHATSAPP`)
  with a prefilled message (`WHATSAPP_DEFAULT_MESSAGE`: "Quiero saber más sobre
  Kairo" / "I want to know more about Kairo"), as a floating button on every
  page and in the contact section.

Prices, plans and "free" claims do not appear anywhere until the owner decides
pricing.

## Home page

| # | Section | Goal | Content it must cover | Primary action |
|---|---|---|---|---|
| 1 | Header | Orientation | Product name (`PUBLIC_APP_NAME`), anchors to sections, language switch | Join the waitlist |
| 2 | Hero | Say what the product is in one look | Build good habits and quit bad ones, measured honestly; works on phone and desktop; works offline | Join the waitlist |
| 3 | Problem | Make the visitor recognize the pain | Streaks that die on one bad day, plans in the calendar disconnected from what was done, apps that need a connection to log | Scroll |
| 4 | How it works | Explain the model in three or four steps | Create categories and habits (or import a CSV); set a minimum and a target; log or run a focus session; watch streaks, milestones and the weekly report | Join the waitlist |
| 5 | Positive and negative habits | Show both modes | Minimum and target for habits to build; clean days and relapses for habits to quit; archive after 30 compliant periods | None |
| 6 | Calendar and focus sessions | Present the differentiator | Read-only Google Calendar link, sessions attached to the block in progress, only real focus minutes count, planned versus logged | Join the waitlist |
| 7 | Dashboard and weekly report | Show measurement | Indicators, charts, heatmap, weekly report against each minimum, week header | None |
| 8 | Offline | Remove the connectivity objection | Logging and sessions work without a connection and sync later | None |
| 9 | Gentle gamification | Motivation without pressure | Coins for compliance, streak freeze, milestones at 7 to 365 days; no leaderboards | None |
| 10 | Privacy and security | Remove the trust objection | Data isolated per account, calendar read-only and revocable, export and delete anytime, Law 1581 and GDPR-ready; link to the privacy policy | Read policy |
| 11 | Install | Explain the PWA | How it installs on Android, desktop and iOS once available; the iOS notification limits stated plainly | None |
| 12 | FAQ | Answer the rest | When it opens (waitlist), languages, devices, iOS limits, which calendars, import, data deletion. No pricing questions | None |
| 13 | Waitlist | Capture interest | The waitlist form (below) | Submit |
| 14 | Contact | Offer a human channel | WhatsApp link with the prefilled message, `SUPPORT_EMAIL` | Open WhatsApp |
| 15 | Footer | Legal and contact | Legal pages, `SUPPORT_EMAIL`, WhatsApp, company name, language switch | None |

Floating on every page (home, legal pages, 404): a WhatsApp button with the
prefilled message in the page's language.

## Waitlist form

| Field | Required | Notes |
|---|---|---|
| Name | Yes | Plain text |
| Email | Yes | Trimmed and lowercased on the server |
| Consent | Yes | Checkbox linking the privacy policy and the Habeas Data authorization |
| Honeypot | Hidden | Spam control, never shown |

- One submission per email: a repeated email answers success without a new
  record (no enumeration of who is on the list).
- Success and error messages in both languages; no em dash.
- Storage and server function: `architecture.md`, "Waitlist".

## Legal pages

| Page | Goal | Source |
|---|---|---|
| Privacy policy | Data processing policy with the content Decree 1377 of 2013 requires, GDPR-ready, covering the app and the waitlist | Standard template adapted to `kairo-docs/docs/privacy/privacy-requirements.md` |
| Habeas Data authorization | The authorization text shown in the waitlist form and at app registration, including the separate sensitive data consent of the app | Standard template |
| Terms of service | Conditions of use | Standard template |
| 404 | Recover lost visitors | None |

Legal texts are standard templates, not product-specific legal drafting
(decided on 09-11-2026). The Spanish version is binding for Colombian users.

## Content rules

- Every section's data lives in one typed module per locale
  (`src/content/es.ts`, `src/content/en.ts`); the FAQ JSON-LD reads the same
  data as the visible FAQ.
- No testimonials, metrics, logos or prices until they are real and decided.
- No em dash in any string; sentence case; plain words.
- Screenshots only of the real product, once it exists.
