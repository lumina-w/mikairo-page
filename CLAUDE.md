# CLAUDE.md

Guidance for Claude Code when working in `kairo-page`, the Astro landing of
Kairo by Lúmina W. `AGENTS.md` carries the same rules in a
generic form; the two never contradict each other. This file wins over
`~/.claude/CLAUDE.md` where they overlap.

## Status

Documentation phase: there is no application code yet. Until the owner opens
the build phase and delivers the visual design, the only valid changes here
are documentation and repository configuration.

## Read before acting

1. `kairo-docs/docs/VARIABLES.md` (name, domains, WhatsApp contact).
2. `kairo-docs/docs/product/overview.md` and `mvp-scope.md`: the landing only
   promises what the MVP does.
3. `kairo-docs/docs/privacy/privacy-requirements.md` for the legal pages.
4. This repository's `docs/content-structure.md`, `docs/seo.md`,
   `docs/i18n.md`, `docs/architecture.md` and the latest checkpoint.

## Scope

- Static pages, legal pages, SEO assets, landing translations, the waitlist
  Vercel Function and the WhatsApp contact link.
- Never: application code of the PWA, calls to the Kairo API, personal data
  beyond the waitlist entry, pricing, product-wide documentation (that is
  `kairo-docs`).

## Rules

- **MVP only, and only what exists.** The landing never presents a Phase 2
  item (push reminders, PDF reports, garden, AI chatbot, Google Fit,
  Microsoft Calendar, `.xlsx` import, projects and tasks, paid plans) as
  available.
- **English only** in code, comments, docs, commits and PRs. Page copy exists
  in `es` and `en`.
- **No em dashes in any rendered string** (and none in the repository).
- **Same stack as `terracore-page`**, no UI framework: interactivity is
  vanilla JavaScript in Astro `<script>` blocks.
- **Security first.** Only `PUBLIC_*` variables reach the client; strict CSP
  in `vercel.json`; any new external origin updates the CSP in the same PR;
  no third-party script without consent where the privacy policy requires it.
- **The product name** comes from one constant fed by `PUBLIC_APP_NAME`;
  never hardcode "Kairo" in components.
- **Copy and design are not invented here.** `docs/content-structure.md`
  lists sections and goals only; final copy and visual design come from the
  owner.
- **Conventional Commits** with a mandatory scope; dates `DD-MM-YYYY` in
  documentation.

## Commands (future, placeholders)

| What | Command |
|---|---|
| Dev server | `TBD` (`pnpm run dev`) |
| Build | `TBD` (`pnpm run build`) |
| Typecheck | `TBD` (`pnpm run typecheck`, astro check) |
| Lint | `TBD` (`pnpm run lint`) |
| Format check | `TBD` (`pnpm run format:check`) |
| Unit tests | `TBD` (`pnpm run test`, Vitest) |
| E2E | `TBD` (`pnpm run test:e2e`, Playwright) |

They follow the shared CI workflow `shared-ci-astro.yml` once the project
exists.

## Working here

**Allowed without asking:** reading files, `git status`, `git log`,
`git diff`, `git branch -a`, and, once they exist, the commands above.

**Never do:** push to `dev`, `stg` or `main`; merge; commit `.env` or real
values; add a form or script that posts to another origin without updating
the CSP; promise features outside the MVP; copy TerraCore copy, assets or
content.

## Done criteria

Documentation phase: `kairo-docs/docs/quality/definition-of-done.md`
("For every change"). Build phase: the same document plus the commands above
passing locally and in CI.

## Git

### Shared git flow

<!-- shared-git-flow:start -->

@.claude/shared-git-flow.md

<!-- shared-git-flow:end -->

`.commitlintrc.json` extends `@lumina-w/dev-standards/commitlint` and the
shared flow callers of `lumina-w/agents` live in `.github/workflows/`,
byte-identical to the other Lúmina W repos. Local hooks: run
`bash <path to dev-standards>/setup.sh` once per clone. GitHub settings that
are still pending: `CONTRIBUTING.md`.
