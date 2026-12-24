export const SITE_NAME = 'Fatpig Fund'

export const CONTACT_EMAIL = 'connect.foodoos@gmail.com'
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}`

function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL
  if (configured) return configured.replace(/\/$/, '')

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
  if (vercelHost) return `https://${vercelHost}`

  return 'http://localhost:3000'
}

export const SITE_URL = resolveSiteUrl()

export const APPLICATION_FORM_URL: string = ''

export const APPLY_HREF = APPLICATION_FORM_URL || '/#apply'
