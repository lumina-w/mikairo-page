# Landing architecture

Last updated: 09-11-2026

The landing reuses the stack and structure of the TerraCore landing
(`terracore-page`), adapted to Kairo. Nothing exists yet.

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
| Hosting | Vercel, static; security headers and CSP in `vercel.json` | `main` to production, `stg` to a preview environment |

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
  utils/          # constants (PUBLIC_APP_NAME, app sign-up URL), helpers
public/           # fonts, icons, og image, robots.txt, llms.txt, site.webmanifest
e2e/              # Playwright specs
```

Import aliases (`@atoms`, `@molecules`, `@organisms`, `@templates`,
`@layouts`, `@content`, `@utils`) enforce the atomic design layers, as in the
reference landing.

## Data and calls

- No database, no server function and no personal data in the MVP.
- Calls to action link to the PWA sign-up URL (`PUBLIC_APP_URL` plus the
  register path); the landing never calls the Kairo API.
- Whether a waitlist or contact form is needed before launch is an open item
  for the owner; if it is, it is designed in `kairo-docs` first and adds a
  Vercel Function, its CSP and its privacy text in the same change.

## Environment variables

Build time, public (bundled):

| Variable | Description |
|---|---|
| `PUBLIC_APP_NAME` | Product name; the single place to rename the product |
| `PUBLIC_SITE_URL` | Canonical site URL (from `PRODUCT_DOMAIN`), used by Astro `site` and the sitemap |
| `PUBLIC_APP_URL` | URL of the PWA, target of sign-up and login links |
| `PUBLIC_SUPPORT_EMAIL` | Support and privacy mailbox shown on legal pages (`SUPPORT_EMAIL`) |
| `PUBLIC_ANALYTICS_ID` | Optional analytics id; empty disables analytics; requires consent (`docs/seo.md`) |

No server-only variables in the MVP. `.env.example` lists these names with
placeholder values once the project exists.

## Security

- Strict CSP: `default-src 'self'`, no inline scripts except hashed Astro
  output, `connect-src 'self'` plus analytics if enabled, `frame-ancestors
  'none'`; HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- Every new external origin updates the CSP in the same PR.
- gitleaks and `pnpm audit` in CI through the shared workflows.

## Constraints

- No em dash in any rendered string.
- Only MVP features are presented as available.
- The layout file with inline scripts may need a Prettier exclusion, as in the
  reference landing; document it in `CLAUDE.md` when it happens.
