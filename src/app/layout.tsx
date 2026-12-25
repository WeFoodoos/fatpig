import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { ClickFlow } from '@/components/click-flow'
import { JsonLd } from '@/components/json-ld'
import { ScrollManager } from '@/components/scroll-manager'
import { absoluteUrl, OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'
import { graphSchema, organizationSchema, websiteSchema } from '@/lib/structured-data'
import './globals.css'

const defaultTitle = 'Pre-seed Startup Funding up to ₹25 Lakh | Fatpig Fund'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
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
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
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
      </body>
    </html>
  )
}
