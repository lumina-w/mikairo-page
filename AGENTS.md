# AGENTS.md: mikairo-page

Instructions for any AI coding agent working in this repository. What goes in
each section is in the Documentation Standard of `lumina-w/engineering-standards`
(`docs/engineering-standard/documentation-standard.md`, "AGENTS.md").

## Contents

<!-- toc -->
- [Mandatory standard](#mandatory-standard)
- [Project](#project)
  - [Read before acting](#read-before-acting)
- [Commands](#commands)
- [Architecture map](#architecture-map)
- [Conventions](#conventions)
- [Testing](#testing)
- [Constraints](#constraints)
  - [When to ask instead of assuming](#when-to-ask-instead-of-assuming)
- [Related repositories](#related-repositories)
<!-- tocstop -->

## Mandatory standard

Before any change, read `.agents/agent-standard.md` and follow it. It is the
Lúmina W agent standard, a byte-for-byte copy of `docs/agent-standard.md` in
`lumina-w/engineering-standards`: branches, commits, verification, collision
checks, pull requests, merging limits and documentation. Never edit the copy
here; change the canonical file and recopy it. This file adds only what is
specific to this repository and wins over the standard where they overlap.

The git flow of this repo is in `.claude/shared-git-flow.md`.

## Project

`mikairo-page` is the static Astro landing of Mi Kairo, the habit tracking PWA
by Lúmina W (kind: landing). It is in the build phase: home, privacy, terms,
Habeas Data and 404, in `es` and `en`, built from the owner's design. Visual
changes follow that design pixel for pixel; new sections or copy need a new
design from the owner.

In scope: static pages, legal pages, SEO assets, landing translations, the
cookie consent with GA4, the OS-backed waitlist form and the WhatsApp contact
link.

### Read before acting

1. `mikairo-docs/docs/VARIABLES.md` (name, domains, WhatsApp contact).
2. `mikairo-docs/docs/product/overview.md` and `mvp-scope.md`: the landing
   only promises what the MVP does.
3. `mikairo-docs/docs/privacy/privacy-requirements.md` for the legal pages.
4. This repository's `docs/content-structure.md`, `docs/seo.md`,
   `docs/i18n.md`, `docs/architecture.md` and the latest checkpoint.

## Commands

Run from the repository root with the Node version of `.nvmrc`. This table is
the only place they are written; the README links here.

| Task | Command |
|---|---|
| Install | `pnpm install --frozen-lockfile` |
| Test (unit) | `pnpm run test` (Vitest); `pnpm run test:coverage` in CI |
| Test (E2E) | `pnpm run test:e2e` (Playwright, builds with a test GA id so the cookie banner shows) |
| Typecheck | `pnpm run typecheck` (astro check) |
| Lint | `pnpm run lint` |
| Format | `pnpm run format`; check only with `pnpm run format:check` |
| Build | `pnpm run build` |
| Run locally | `pnpm run dev` (`http://mikairo-page.localhost:4321`) |
| Tables of contents | `python3 <engineering-standards>/scripts/docs_toc.py --fix` |

CI runs them through the shared workflow `shared-ci-astro.yml`. Done criteria:
`mikairo-docs/docs/quality/definition-of-done.md` ("For every change") plus
these commands passing locally and in CI.

## Architecture map

| Folder | What lives there |
|---|---|
| `src/components/` | Atomic design: `atoms/`, `molecules/`, `organisms/` (page sections, header, footer, cookie layer), `templates/` (landing, legal, 404) |
| `src/pages/` | Routes; each page only picks a template and a locale |
| `src/content/` | Typed page copy per locale (`es.ts`, `en.ts`, `types.ts`) |
| `src/scripts/` | Vanilla TypeScript for interactivity, one entry in `BaseLayout` |
| `src/styles/` | `tokens.css` (design tokens), fonts and global styles |
| `src/utils/` | Constants (`APP_NAME`, `waLink()`), routes, icons |
| `public/` | Self-hosted fonts, favicons, `theme-init.js`, `robots.txt`, `llms.txt` |
| `e2e/` | Playwright specs |
| `docs/` | Landing-specific docs: architecture, content structure, SEO, i18n, roadmap, checkpoints |

Details in [docs/architecture.md](/docs/architecture.md).

## Conventions

- Same stack as `terracore-page` except Tailwind and astro-icon, no UI
  framework: interactivity is vanilla JavaScript (`src/scripts/`), styles are
  scoped CSS per component on the tokens of `src/styles/tokens.css`, icons
  come from `src/utils/icons.ts`.
- Atomic design: `atoms/` import no other components except atoms; pages only
  pick a template and a locale.
- Scoped styles use the class strategy: a class a parent styles must never
  match the root class of a child it renders, or the parent rule leaks into
  the child.
- Page copy lives in `src/content/es.ts` and `en.ts` and comes from the
  owner's design; legal texts are standard templates pending legal review.
- The product name comes from one constant fed by `PUBLIC_APP_NAME`; never
  hardcode "Mikairo" in components.
- English in code, comments, docs, commits and PRs; page copy in `es` and
  `en`. Dates `DD-MM-YYYY` in documentation.

## Testing

- Unit tests (Vitest) cover typed content, helpers and the CSP in
  `vercel.json` (a test fails if `unsafe-inline` appears).
- E2E tests (Playwright, `e2e/`) run against the built `dist/` served
  locally; no database or external service is needed.
- Run one unit test with `pnpm exec vitest run <file>` and one E2E spec with
  `pnpm exec playwright test <file>`.

## Constraints

- Language of end-user-facing text: Spanish and English.
- Only MVP features are presented as available: never a Phase 2 item (push
  reminders, PDF reports, garden, AI chatbot, Google Fit, Microsoft Calendar,
  `.xlsx` import, projects and tasks, paid plans). The landing only promises
  what exists.
- No em dash in any rendered string, nor anywhere in the repository; no
  emojis.
- No inline code: no `style=""` and no inline `<script>` (JSON-LD aside),
  because the CSP is `script-src 'self'` and `style-src 'self'`.
- Only `PUBLIC_*` variables reach the client; the strict CSP lives in
  `vercel.json` and any new external origin updates it in the same PR; no
  third-party script without the consent the privacy policy requires.
- Never application code of the PWA, client-side calls to the Mikairo API
  (the build-time public catalog fetch via `CATALOG_API_URL` with local
  fallback is allowed), hard-coded plan prices or product-wide documentation
  (that is `mikairo-docs`).
- Never copy TerraCore copy, assets or content, and never invent copy or
  visual design here.
- Never commit `.env` or real values.

### When to ask instead of assuming

- Copy, claims, pricing or legal text are needed.
- A new external service (analytics, forms, fonts CDN) would be added.
- The domain or the product name is needed.

```
BLOCKED: <task>
REASON: <what is missing or ambiguous>
NEED: <the decision or data required>
```

## Related repositories

| Repository | What crosses between them |
|---|---|
| `mikairo-docs` | Product scope, variables, privacy requirements and ADRs the landing follows |
| `mikairo-back` | Public catalog (`/api/v1/public/*`) fetched at build time when `CATALOG_API_URL` is set |
| `mikairo-front` | The PWA the header login links to (`PUBLIC_APP_URL`) |
| `luminaw-os` | Receives the waitlist leads (`PUBLIC_LEAD_API_URL`) |
| `terracore-page` | Reference landing for the stack and structure; no copy or assets are shared |
