# Landing architecture

Last updated: 09-11-2026

The landing reuses the stack and structure of the TerraCore landing
(`terracore-page`), adapted to Kairo. Nothing exists yet, and nothing is built
until the owner delivers the visual design.

## Stack

| Piece | Choice | Notes |
|---|---|---|
| Framework | Astro, `output: 'static'`, `trailingSlash: 'always'` | Pre-rendered at build time, no adapter, no `prerender = false` route |
| UI | No UI framework | Interactivity is vanilla JavaScript in Astro `<script>` blocks, driven by `data-*` attributes |
| Styling | Tailwind CSS v3 through `postcss.config.mjs` | Design tokens as CSS custom properties in `src/styles/globals.css`; components use tokens, never raw values |
| Icons | astro-icon with Iconify JSON sets | |
| SEO | `@astrojs/sitemap`, JSON-LD, `public/robots.txt`, `public/llms.txt` | `docs/seo.md` |
| Fonts | Self-hosted `woff2` in `public/fonts/` | No font CDN, fewer origins in the CSP |
| Language | TypeScript strict | `astro check` as typecheck |
| Package manager | pnpm, `packageManager` field; Node pinned in `.nvmrc` and `engines` | |
| Tests | Vitest for typed content and helpers; Playwright E2E against the built `dist/` | |
| Quality | ESLint, Prettier, Lighthouse CI | |
| Hosting | Vercel, static plus Vercel Functions in `api/`; security headers and CSP in `vercel.json` | `main` to production (`kairo.co`), `stg` to a preview environment |

## Planned layout

```
src/
  components/
    atoms/        # smallest reusable pieces
    molecules/    # small compositions (brand, chips)
    organisms/    # page sections (see docs/content-structure.md), header, footer
    templates/    # LandingTemplate assembling the sections in order
  layouts/        # BaseLayout (head, metadata, skip link, header, footer), LegalLayout
  pages/
    es/           # index, privacidad, habeas-data, terminos, 404
    en/           # index, privacy, habeas-data, terms, 404
    index.astro   # language redirect (docs/i18n.md)
  content/        # typed content per locale (es.ts, en.ts): one source per section
  scripts/        # vanilla JS modules (reveal on scroll, FAQ accordion, nav toggle)
  styles/         # globals.css with tokens and Tailwind directives
  utils/          # constants (PUBLIC_APP_NAME, WHATSAPP_NUMBER, waLink()), helpers
public/           # fonts, icons, og image, robots.txt, llms.txt, site.webmanifest
api/              # Vercel Functions: waitlist.ts
e2e/              # Playwright specs
```

Import aliases (`@atoms`, `@molecules`, `@organisms`, `@templates`,
`@layouts`, `@content`, `@utils`) enforce the atomic design layers, as in the
reference landing.

## Data and calls

- The landing never calls the Kairo API and has no database of its own.
- **Waitlist.** The form posts JSON with `fetch()` to `/api/waitlist`, a Vercel
  Function in the repo-root `api/` folder (no Astro adapter, the same pattern
  as the lead form of the other Lúmina W landings). The function:
  - requires `name`, `email` and `consent: true`; trims and lowercases the
    email and validates its format; checks the honeypot again;
  - sets `product = 'kairo'`, `consent_at` (server time), `source` (page path),
    `locale` and `user_agent` itself; never stores the IP;
  - inserts into `public.leads`, the table shared by the Lúmina W landings in
    the production Supabase project, with the service role key that lives only
    in Vercel's server-side variables; `UNIQUE (product, email)` turns a
    repeated email into a success answer without a new row;
  - stores only when `VERCEL_ENV` is `production`; previews and local runs
    validate and answer 503 `storage_disabled`;
  - optionally notifies `SUPPORT_EMAIL` through Brevo; a failed email never
    loses a stored entry.
- **Shared table change pending.** `public.leads` accepts only the products
  listed in its `leads_product_check` constraint (`terracore`, `okroot`,
  `luminaw`). Adding `kairo` means changing `supabase/leads.sql`, which is
  byte-identical in `terracore-page`, `okroot-page` and `luminaw-page`, in all
  of them plus `kairo-page` in one task, and applying it by hand in Supabase.
  That happens when the landing is built.
- **WhatsApp.** Plain links to `https://wa.me/<CONTACT_WHATSAPP>?text=<message>`
  built from one constant (`WHATSAPP_NUMBER`, `waLink()`), with the prefilled
  message of `kairo-docs/docs/VARIABLES.md`. No data leaves the page.

## Environment variables

Build time, public (bundled):

| Variable | Description |
|---|---|
| `PUBLIC_APP_NAME` | Product name; the single place for it in the landing |
| `PUBLIC_SITE_URL` | Canonical site URL (`https://kairo.co`), used by Astro `site` and the sitemap |
| `PUBLIC_SUPPORT_EMAIL` | Support and privacy mailbox shown on legal pages (`contact@luminaw.co` for now) |
| `CONTACT_WHATSAPP` | Lúmina W WhatsApp, digits only with the country code; feeds `WHATSAPP_NUMBER` and `waLink()` |
| `PUBLIC_ANALYTICS_ID` | Optional analytics id; empty disables analytics; requires consent (`docs/seo.md`) |

Server only (Vercel Functions, never `PUBLIC_*`):

| Variable | Description |
|---|---|
| `SUPABASE_URL` | Shared production Supabase project; Production environment only |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key for `public.leads`; Production only; sensitive |
| `BREVO_API_KEY` | Optional notification of new waitlist entries |
| `CONTACT_TO` | Inbox for the notification (`SUPPORT_EMAIL`) |
| `CONTACT_FROM` | Brevo-verified sender on `kairo.co` |

`.env.example` lists these names with placeholder values once the project
exists.

## Security

- Strict CSP: `default-src 'self'`, `form-action 'self'` (the waitlist posts
  to its own `/api/waitlist`), no inline scripts except hashed Astro
  output, `connect-src 'self'` plus analytics if enabled, `frame-ancestors
  'none'`; HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- Every new external origin updates the CSP in the same PR.
- gitleaks and `pnpm audit` in CI through the shared workflows.

## Constraints

- No em dash in any rendered string.
- Only MVP features are presented as available.
- The layout file with inline scripts may need a Prettier exclusion, as in the
  reference landing; document it in `CLAUDE.md` when it happens.
