export const SITE_NAME = 'Fatpig Fund'
export const SITE_DESCRIPTION =
  'Fatpig Fund backs early-stage founders with pre-seed funding of up to ₹25 lakh plus practical support for hiring, operations, compliance and legal needs.'
export const LEGAL_LAST_UPDATED = '2026-12-25'
export const LEGAL_LAST_UPDATED_LABEL = '25 December 2026'
export const CONTENT_LAST_UPDATED = '2026-12-25'
export const CONTENT_LAST_UPDATED_LABEL = '25 December 2026'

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

export const SITE_URL = resolveSiteUrl()

export function absoluteUrl(path = '/') {
  if (!path || path === '/') return SITE_URL
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

export const OG_IMAGE_PATH = '/og-image.png?v=2'

export const OG_IMAGE = {
  url: absoluteUrl(OG_IMAGE_PATH),
  width: 1200,
  height: 630,
  alt: 'Fatpig Fund — pre-seed funding up to ₹25 lakh',
}

export const SITE_LOGO = {
  url: `${SITE_URL}/logo.png`,
  width: 512,
  height: 512,
  alt: 'Fatpig Fund logo',
}

export const APPLICATION_FORM_URL = 'https://forms.gle/QwZy4QU1fZTsfV6e9'

export const APPLY_HREF = APPLICATION_FORM_URL || '/#apply'
