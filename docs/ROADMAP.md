# Roadmap (kairo-page)

Last updated: 09-11-2026

> **No Phase 2 work starts until every MVP item is complete.**

Landing part of the roadmap. The full roadmap, with Phase 2, Phase 3+ and the
backlog of ideas, is
[`kairo-docs/docs/ROADMAP.md`](https://github.com/lumina-w/kairo-docs/blob/main/docs/ROADMAP.md);
this file only lists what changes in this repository and never adds items of
its own.

## MVP (landing deliverables)

- [ ] Repository setup: `dev` and `stg`, branch protection, `@lumina-w/dev-standards`, CI callers (`shared-ci-astro.yml`, pnpm audit, gitleaks, Lighthouse, commitlint, PR title, base validation)
- [ ] Astro skeleton with the `terracore-page` stack, localized routes, tokens
- [ ] Vercel project (production from `main`, preview from `stg`), `vercel.json` with headers and CSP
- [ ] Visual design delivered by the owner (blocks every item below)
- [ ] Home page sections of `docs/content-structure.md`, with final copy from the owner
- [ ] Waitlist form and `api/waitlist.ts`, with `kairo` added to the shared `public.leads` table
- [ ] WhatsApp contact link and floating button with the prefilled message
- [ ] Legal pages in both languages from standard templates (MVP item 15)
- [ ] SEO: metadata, JSON-LD, sitemap, robots, llms.txt
- [ ] Unit, E2E and Lighthouse checks green

## Phase 2 and later

Not planned here. See the main roadmap.
