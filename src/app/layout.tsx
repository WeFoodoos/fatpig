import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { ClickFlow } from '@/components/click-flow'
import { GoogleAnalytics } from '@/components/google-analytics'
import { JsonLd } from '@/components/json-ld'
import { ScrollManager } from '@/components/scroll-manager'
import { GA_MEASUREMENT_ID } from '@/lib/analytics'
import { HOME_TITLE, SITE_DESCRIPTION, SITE_NAME } from '@/lib/site'
import { absoluteUrl, OG_IMAGE, SITE_URL } from '@/lib/site-url'
import { graphSchema, organizationSchema, websiteSchema } from '@/lib/structured-data'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: absoluteUrl('/') }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'Business',
  formatDetection: { email: false, address: false, telephone: false, date: false },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: absoluteUrl('/'),
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#ffcee0',
}

const siteJsonLd = graphSchema([organizationSchema(), websiteSchema()])

// The analytics script is only served from /_vercel on Vercel deployments. Outside Vercel it
// would 404 in production builds and, in dev, request an external debug script the CSP blocks.
const analyticsEnabled = process.env.VERCEL === '1'

// Google Analytics 4 only reports from a production build on a production (or non-Vercel) host, so
// dev servers and Vercel preview deployments stay out of the property. A missing or malformed
// NEXT_PUBLIC_GA_MEASUREMENT_ID disables it entirely and the site runs unchanged.
const gaEnabled =
  Boolean(GA_MEASUREMENT_ID) &&
  process.env.NODE_ENV === 'production' &&
  (process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === 'production')

/**
 * Root layout: html shell, site-wide metadata and viewport, the site-level JSON-LD graph, plus
 * the behaviour mounted on every page (skip link, scroll handling, click flow, analytics).
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN">
      <body>
        <div id="top" aria-hidden="true" />
        <a className="skip-link" href="#main-content" data-scroll-instant>
          Skip to main content
        </a>
        <JsonLd data={siteJsonLd} />
        {children}
        <ScrollManager />
        <ClickFlow />
        {analyticsEnabled ? <Analytics /> : null}
        {gaEnabled ? <GoogleAnalytics /> : null}
      </body>
    </html>
  )
}
