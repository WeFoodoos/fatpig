/**
 * Brand and site-wide constants: name, tagline, contact details, content dates and URL helpers.
 * Shared marketing copy lives in `content.ts`; per-route SEO data lives in `routes.ts`.
 */

export const SITE_NAME = 'Fatpig Fund'
export const SITE_DESCRIPTION =
  'Fatpig Fund backs early-stage founders with pre-seed funding of up to ₹25 lakh plus practical support for hiring, operations, compliance and legal needs.'
/** Homepage title, reused as the root layout fallback so the two can never drift apart. */
export const HOME_TITLE = 'Pre-seed Startup Funding up to ₹25 Lakh | Fatpig Fund'

// These dates surface in structured data, sitemap `lastModified`, llms.txt and page copy,
// so bump them whenever visible content or legal text changes (see DESIGN_GUIDE §8).
export const LEGAL_LAST_UPDATED = '2026-12-25'
export const LEGAL_LAST_UPDATED_LABEL = '25 December 2026'
export const CONTENT_LAST_UPDATED = '2026-12-26'
export const CONTENT_LAST_UPDATED_LABEL = '26 December 2026'

export const CONTACT_EMAIL = 'connect.foodoos@gmail.com'
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}`

function normalizeSiteUrl(value: string) {
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`
  return withProtocol.replace(/\/+$/, '')
}

function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim()
  if (configured) return normalizeSiteUrl(configured)

  // Vercel exposes the production domain on every deployment (including previews) so shared
  // preview links still get a real canonical instead of localhost.
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_BRANCH_URL ??
    process.env.VERCEL_URL
  if (vercelHost) return normalizeSiteUrl(vercelHost)

  if (process.env.NODE_ENV === 'production' && !process.env.VERCEL) {
    throw new Error(
      'Set NEXT_PUBLIC_SITE_URL (for example https://your-domain.com) before running a production build outside Vercel. Canonical, Open Graph, sitemap and robots URLs all depend on it.',
    )
  }

  return 'http://localhost:3000'
}

/** Canonical origin for the current deployment, resolved from env vars (see `resolveSiteUrl`). */
export const SITE_URL = resolveSiteUrl()

/** Turns a site-relative path into an absolute URL; the root path returns the bare origin. */
export function absoluteUrl(path = '/') {
  if (!path || path === '/') return SITE_URL
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/** Bump the `?v=` query whenever `public/og-image.png` is replaced so social crawlers refetch it. */
export const OG_IMAGE_PATH = '/og-image.png?v=2'

export const OG_IMAGE = {
  url: absoluteUrl(OG_IMAGE_PATH),
  width: 1200,
  height: 630,
  alt: 'Fatpig Fund — pre-seed funding up to ₹25 lakh',
}

export const SITE_LOGO = {
  url: absoluteUrl('/logo.png'),
  width: 512,
  height: 512,
  alt: 'Fatpig Fund logo',
}

/**
 * Google Form linked from the "Apply" calls to action. Typed as `string` rather than a literal so
 * the empty-string checks in `APPLY_HREF`, `apply-section.tsx`, `content.ts` and `llms.ts` stay
 * meaningful: set it to '' to point every CTA at the on-page pitch guide instead.
 */
export const APPLICATION_FORM_URL: string = 'https://forms.gle/QwZy4QU1fZTsfV6e9'

export const APPLY_HREF = APPLICATION_FORM_URL || '/#apply'
