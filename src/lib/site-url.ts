/**
 * Absolute-URL helpers derived from the deployment's origin: canonical links, Open Graph and
 * JSON-LD URLs, sitemap, robots and llms files.
 *
 * Server-only by design. The origin is resolved from server environment variables, which are not
 * available in the browser, so client components must import the plain constants from `site.ts`
 * instead — importing this module from a client component would evaluate it in the browser bundle.
 */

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
