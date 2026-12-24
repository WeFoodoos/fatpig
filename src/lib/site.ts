export const SITE_NAME = 'Fatpig Fund'
export const SITE_DESCRIPTION =
  'Fatpig Fund backs early-stage startups with up to ₹25 lakh in funding and practical support for hiring, operations, compliance and legal needs.'
export const LEGAL_LAST_UPDATED = '2026-12-24'
export const LEGAL_LAST_UPDATED_LABEL = '24 December 2026'
export const CONTENT_LAST_UPDATED = '2026-12-24'
export const CONTENT_LAST_UPDATED_LABEL = '24 December 2026'

export const CONTACT_EMAIL = 'connect.foodoos@gmail.com'
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}`

function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (configured) return configured.replace(/\/+$/, '')

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
  if (vercelHost) return `https://${vercelHost.replace(/\/+$/, '')}`

  return 'http://localhost:3000'
}

export const SITE_URL = resolveSiteUrl()

export function absoluteUrl(path = '/') {
  if (!path || path === '/') return SITE_URL
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: 'Fatpig Fund — early-stage startup funding up to ₹25 lakh',
}

export const SITE_LOGO = {
  url: `${SITE_URL}/logo.png`,
  width: 512,
  height: 512,
  alt: 'Fatpig Fund logo',
}

export const APPLICATION_FORM_URL = 'https://forms.gle/QwZy4QU1fZTsfV6e9'

export const APPLY_HREF = APPLICATION_FORM_URL || '/#apply'
