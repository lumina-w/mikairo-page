# SEO

Last updated: 09-11-2026

## Metadata

- One `<title>` and meta description per page and locale, from the typed
  content modules.
- Canonical URL from `PUBLIC_SITE_URL` with the trailing slash convention.
- `hreflang` alternates for `es` and `en` plus `x-default` pointing at the
  language redirect (`docs/i18n.md`).
- Open Graph and Twitter card tags with a 1200x630 image per locale.
- `lang` attribute per page; `theme-color`; favicons and `site.webmanifest`.

## Structured data (JSON-LD)

- `Organization` for `COMPANY_NAME` on every page.
- `SoftwareApplication` (category health and fitness or productivity,
  operating system "Web", no `offers` until pricing is decided) on the home
  page.
- `FAQPage` built from the same data as the visible FAQ.
- `BreadcrumbList` on legal pages.

## Crawling

- `@astrojs/sitemap` generates the sitemap with both locales and alternates.
- `robots.txt` allows everything and points at the sitemap; staging previews
  are not indexed (`X-Robots-Tag: noindex` on non-production deployments).
- `llms.txt` with a plain-text product summary that only states MVP features.

## Keywords and positioning

Defined by the owner once the name is final. Topics the content naturally
covers: habit tracker, quit habits, streaks, pomodoro with calendar, offline
habit app, in Spanish and English.

## Performance and quality targets

Lighthouse CI on every PR (shared workflow of `lumina-w/agents`), mobile
profile:

| Category | Target |
|---|---|
| Performance | at least 95 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

Means: static HTML, self-hosted fonts with `font-display: swap` and preload of
the critical weights, images through Astro's image pipeline (WebP or AVIF,
explicit sizes), no client framework, minimal JavaScript.

## Analytics

- Optional (`PUBLIC_ANALYTICS_ID` empty disables it).
- Only a privacy-respecting provider, loaded after consent where the privacy
  policy requires it, listed in the CSP.
- No analytics on legal pages beyond what the consent allows.
