# Fatpig Fund

Marketing site for **Fatpig Fund**, which backs early-stage founders with pre-seed funding of up
to ₹25 lakh plus practical support for hiring, operations, compliance and legal needs.

The site is fully static: every page is rendered from in-repo content in
[`src/lib/content.ts`](src/lib/content.ts) and [`src/lib/site.ts`](src/lib/site.ts). There is no
database, no authentication and no server API — funding applications are collected through an
external Google Form linked from the calls to action.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · hand-written CSS ·
`lucide-react` icons · `next/image` + `sharp`. No UI framework, no CSS-in-JS, no Tailwind.

## Getting started

Requires Node.js 24+ and pnpm 12 (see `packageManager` in `package.json`).

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

No environment variables are needed for local development. See
[Environment variables](#environment-variables) for production builds.

## Commands

| Command                             | What it does                                                      |
| ----------------------------------- | ----------------------------------------------------------------- |
| `pnpm dev`                          | Start the Next.js development server                              |
| `pnpm build`                        | Production build (requires `NEXT_PUBLIC_SITE_URL` outside Vercel) |
| `pnpm start`                        | Serve the production build                                        |
| `pnpm lint` / `pnpm lint:fix`       | ESLint (`eslint-config-next` core-web-vitals + TypeScript)        |
| `pnpm typecheck`                    | `tsc --noEmit`                                                    |
| `pnpm format` / `pnpm format:check` | Prettier (`semi: false`, single quotes, width 100)                |
| `pnpm test`                         | Playwright smoke tests in `tests/e2e/` against the dev server     |
| `PW_SERVER=start pnpm test`         | Same suite against the built app (`pnpm build` first)             |

## Environment variables

| Variable                        | Where                                                       | Purpose                                                                                                   |
| ------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`          | Optional locally, required for non-Vercel production builds | Canonical origin used for canonical tags, Open Graph URLs, JSON-LD `@id`s, the sitemap and the llms files |
| `SITE_URL`                      | Optional                                                    | Accepted alias for `NEXT_PUBLIC_SITE_URL`                                                                 |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional                                                    | Google Analytics 4 measurement ID (`G-XXXXXXXXXX`). Set it for the Vercel **Production** environment only |
| `VERCEL`                        | Set by the platform                                         | `1` enables `@vercel/analytics` and satisfies the build-time origin check                                 |
| `VERCEL_ENV`                    | Set by the platform                                         | Google Analytics only runs when this is `production` (or unset, on a non-Vercel host)                     |

`resolveSiteUrl()` in [`src/lib/site-url.ts`](src/lib/site-url.ts) owns the resolution order. That
module is server-only — client components import plain constants from `src/lib/site.ts`, so the
origin logic never runs in the browser bundle:

1. `NEXT_PUBLIC_SITE_URL`, then `SITE_URL`.
2. On Vercel: `VERCEL_PROJECT_PRODUCTION_URL` → `VERCEL_BRANCH_URL` → `VERCEL_URL`, so preview
   deployments still emit a real canonical instead of `localhost`.
3. `http://localhost:3000` in development.
4. A production build running outside Vercel **throws** rather than silently shipping localhost
   canonicals. Set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` to build locally.

## Project structure

```
src/
├── app/                         App Router routes
│   ├── layout.tsx               Root layout: html shell, base metadata, site JSON-LD, global behaviour
│   ├── page.tsx                 Homepage — composes the sections in components/home/
│   ├── globals.css              The entire design system (plain CSS)
│   ├── faq/page.tsx             Founder FAQ, grouped by topic
│   ├── terms/, privacy/         Legal pages
│   ├── not-found.tsx            404 with its own metadata and `noindex`
│   ├── robots.ts, sitemap.ts, manifest.ts, icon.png, apple-icon.png
│   └── llms.txt/, llms-full.txt/  Generated plain-text reference for AI assistants
├── components/
│   ├── layout/                  Page chrome shared by every route
│   │   ├── layout.tsx           <Layout current? mainClassName?> → header, main, footer, reveal
│   │   ├── site-header.tsx      Sticky header, mobile menu
│   │   ├── site-footer.tsx
│   │   ├── logo.tsx             Linked brand lockup: pig mark + wordmark, pink i-dot
│   │   ├── logo-mark.tsx        Inline brand SVG (pig head)
│   │   ├── scroll-reveal.tsx    Reveal-on-scroll observer
│   │   └── index.ts             Barrel: `import { Layout } from '@/components/layout'`
│   ├── home/                    Homepage sections (hero, stats, overview, support, fund, FAQ, apply)
│   ├── faq/                     Accordion and answer renderer
│   ├── scroll-manager.tsx       Same-page link handling (mounted in the root layout)
│   ├── click-flow.tsx           Click ripple + navigation bar
│   ├── google-analytics.tsx     GA4 loader, page_view on route change, delegated CTA/link events
│   ├── count-up.tsx             Animated stat numbers
│   ├── json-ld.tsx              Escaped JSON-LD script tag
│   └── pig-flight-art.tsx       Hero mascot SVG
├── lib/
│   ├── site.ts                  Brand, contact, dates, CTA targets (client-safe)
│   ├── analytics.ts             GA4 measurement ID, `trackEvent` / `trackPageView` (no-ops without an ID)
│   ├── site-url.ts              Server-only absolute URLs: SITE_URL, absoluteUrl, OG_IMAGE, SITE_LOGO
│   ├── content.ts               All marketing copy as data
│   ├── routes.ts                Registry of public routes (source for sitemap/robots/llms/JSON-LD nav)
│   ├── metadata.ts              Per-page metadata builder
│   ├── structured-data.ts       schema.org node builders
│   ├── llms.ts                  Builders for /llms.txt and /llms-full.txt
│   └── events.ts                `site:navigate` event name shared by ScrollManager and the header
├── public/
│   ├── images/                  Mascot artwork (transparent PNG/WebP)
│   ├── logo.png                 Brand mark (512×512)
│   └── og-image.png             Social card (1200×630)
├── tests/e2e/smoke.spec.ts      Playwright smoke tests
├── DESIGN_GUIDE.md              Visual, copy and motion rules — read before any UI change
└── next.config.mjs              Security headers, CSP, image settings
```

## How the pieces fit together

- **Page chrome.** Every page wraps its content in `<Layout>` from `@/components/layout`. Pages
  never render the header or footer directly; `Layout` guarantees `<main id="main-content">` for
  the skip link and mounts the scroll-reveal observer. Pass `current="faq"` to mark the active nav
  item and `mainClassName` for the narrower page columns (`legal`, `faq-page`).
- **Copy.** Marketing copy lives in `src/lib/content.ts` (stats, process steps, support services,
  the fund section, FAQ topics and questions) and brand/contact constants in `src/lib/site.ts`.
  Components render these arrays rather than hard-coding text.
- **Routes and SEO.** `src/lib/routes.ts` is the single registry of public pages. `sitemap.ts`,
  `robots.ts`, the WebSite JSON-LD navigation and both llms files are generated from it, so adding
  a route there updates the whole crawler surface. Per-page metadata comes from
  `buildPageMetadata()`, and each page renders its own JSON-LD graph through `<JsonLd />`.
- **Styling.** All presentation lives in `src/app/globals.css` as flat, hand-written classes
  (`.block`, `.block-part`, `.is-state`). There is no Tailwind, no CSS modules and no inline style
  system; the rules and palette are documented in [`DESIGN_GUIDE.md`](DESIGN_GUIDE.md).
- **Client behaviour.** `ScrollManager`, `ClickFlow`, `ScrollReveal`, `CountUp`, `GoogleAnalytics`,
  the header menu and the FAQ accordion are the only client components. Each degrades safely:
  reduced-motion users and browsers without `IntersectionObserver` get the final state without
  animation, and every interactive control is a native button or link.
- **Analytics.** `GoogleAnalytics` renders only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is a valid
  `G-…` ID, the build is a production build and `VERCEL_ENV` is not `preview`/`development`. It
  disables GA4's automatic page_view and reports `page_view` itself on first load and on every App
  Router navigation, so client-side route changes are counted exactly once. One delegated click
  listener reports `cta_click` (`cta_id`, `cta_text`, `cta_kind`), `faq_topic_click`, `contact_click`
  and `outbound_click`; the FAQ accordion calls `trackEvent('faq_open')` directly. Without an ID
  nothing is loaded, `trackEvent` is a no-op and the CSP keeps its strict Google-free policy.

## Common tasks

**Edit copy or add an FAQ.** Change `src/lib/content.ts`, bump `CONTENT_LAST_UPDATED` /
`CONTENT_LAST_UPDATED_LABEL` in `src/lib/site.ts`, and keep `src/lib/llms.ts` in step if a fact
changed. FAQ topics are grouped automatically; a topic with no questions is hidden along with its
jump chip.

**Change the application form.** Update `APPLICATION_FORM_URL` in `src/lib/site.ts`. Every CTA
(`APPLY_HREF`), the closing section and the llms files read from it; setting it to `''` falls back
to the founder FAQ.

**Add or move a CTA.** Give the link a `data-cta="<section>_<action>"` attribute (for example
`hero_apply` or `faq_page_email`); the delegated listener in `google-analytics.tsx` reports it as
`cta_click` with `cta_id`, `cta_text` and `cta_kind` (`apply`, `faq`, `email`, `external`,
`internal`). Existing IDs: `header_apply`, `header_mobile_apply`, `hero_apply`, `eligibility_faq`,
`home_faq_more`, `apply_section_form`, `apply_section_faq`, `footer_contact`, `faq_page_apply`,
`faq_page_email`, `philosophy_hero_apply`, `philosophy_hero_faq`, `philosophy_cta_apply`,
`philosophy_cta_faq`, `philosophy_cta_email`. Links without an attribute still report
`outbound_click` (other origins) and `contact_click` (inline mailto links).

**Enable Google Analytics.** Create a GA4 web data stream, copy its `G-XXXXXXXXXX` measurement ID,
and add it as `NEXT_PUBLIC_GA_MEASUREMENT_ID` for the Vercel **Production** environment (or in
`.env.local` for a local production build). No code change is needed; the CSP widens for Google's
origins only when the ID is present at build time, so redeploy after adding or removing it.

**Add a page.** Create `src/app/<route>/page.tsx`, wrap the content in `<Layout>`, export
`metadata` from `buildPageMetadata()`, render a JSON-LD graph, and register the route in
`src/lib/routes.ts`. Reuse the existing section patterns and CSS classes before adding new ones.

**Change the logo.** `SiteLogo` (`src/components/layout/logo.tsx`, used by the header and the
footer) pairs the pig head (`logo-mark.tsx`) with the "Fatpig Fund" wordmark, whose i-dot is painted
in the rose accent by `.logo-i::before` in `globals.css` — a dotless "ı" plus a dot sized from Arial
Bold's own dot geometry (all in `em`, so it scales with the logo font-size). The link carries the
brand name through `aria-label` and the wordmark is `aria-hidden`, so keep `SITE_NAME` and the
`aria-label` in sync. The raster marks (`public/logo.png`, `src/app/icon.png`,
`src/app/apple-icon.png`, `public/og-image.png`) are separate files.

**Change the social image.** Replace `public/og-image.png` (1200×630), then bump the `?v=` query in
`OG_IMAGE_PATH` so crawlers refetch it. `OG_IMAGE` feeds metadata, structured data and the sitemap.

**Restyle anything.** Read [`DESIGN_GUIDE.md`](DESIGN_GUIDE.md) first — it is the source of truth
for palette, typography, spacing, motion, copy voice and the accessibility checklist.

## Security and privacy

- Response headers are configured in [`next.config.mjs`](next.config.mjs): an enforcing
  `Content-Security-Policy`, HSTS, `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy` and a
  `Permissions-Policy` that disables camera, microphone, geolocation, payment and USB.
- Development builds add `'unsafe-eval'` to `script-src` (selected by the Next.js config phase,
  never by `NODE_ENV`), so production servers keep the strict policy.
- `@vercel/analytics` is cookieless and only mounts when `VERCEL=1`, outside of which its script is
  not served. Google Analytics 4 is optional and mounts only with a valid
  `NEXT_PUBLIC_GA_MEASUREMENT_ID` in a production build; when enabled it sets first-party `_ga`
  cookies and its origins are added to `script-src`, `img-src` and `connect-src` in
  `next.config.mjs`. No advertising trackers run, and the Privacy Policy describes both tools.
- JSON-LD is serialised with `<` escaped so content can never close the script tag.
- Applications are handled by Google Forms, not by this codebase; the Privacy Policy describes what
  is collected and how founders can exercise their rights.

## Testing and CI

```bash
pnpm test                    # dev server, auto-started by Playwright
PW_SERVER=start pnpm test    # production build (run `pnpm build` first)
```

The suite covers homepage metadata and JSON-LD, stat counters settling, same-page hash scrolling
with focus handling, the FAQ accordion, the FAQ page's structured data, 404 metadata/noindex,
mobile menu behaviour (open, Escape with focus return, navigation, same-page close) and horizontal
overflow at 320–390px.

`.github/workflows/ci.yml` runs on every pull request and push to `main`:
`pnpm install --frozen-lockfile` → `format:check` → `lint` → `typecheck` → `build` → Playwright
against the production server. CI builds with a placeholder `NEXT_PUBLIC_SITE_URL` because the
build refuses to fall back to localhost outside Vercel.

## Deployment

Deploy on Vercel; no configuration is needed beyond the platform defaults. The production origin is
read from Vercel's own environment variables, Vercel Web Analytics switches on automatically, and
every route (including the llms files) is statically generated. For a non-Vercel host, set
`NEXT_PUBLIC_SITE_URL` in the build environment. To add Google Analytics, set
`NEXT_PUBLIC_GA_MEASUREMENT_ID` for Production only and redeploy — previews and local dev builds
stay silent even when the variable exists in their environment.

## Documentation map

| Document                                     | Covers                                                                                                  |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `README.md` (this file)                      | Setup, commands, environment, architecture, workflows                                                   |
| [`DESIGN_GUIDE.md`](DESIGN_GUIDE.md)         | Palette, typography, layout, components, motion, copy voice, accessibility checklist, redesign playbook |
| [`src/lib/content.ts`](src/lib/content.ts)   | The copy itself, typed and commented                                                                    |
| [`src/lib/site.ts`](src/lib/site.ts)         | Brand constants, dates and CTA targets (client-safe)                                                    |
| [`src/lib/site-url.ts`](src/lib/site-url.ts) | Server-only URL resolution and absolute URL helpers                                                     |
