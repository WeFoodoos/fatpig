import type { Metadata, Viewport } from 'next'
import { ClickFlow } from '@/components/click-flow'
import { JsonLd } from '@/components/json-ld'
import { ScrollReset } from '@/components/scroll-reset'
import { absoluteUrl, OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'
import { graphSchema, organizationSchema, websiteSchema } from '@/lib/structured-data'
import './globals.css'

const defaultTitle = 'Early-Stage Startup Funding up to ₹25 Lakh | Fatpig Fund'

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <div id="top" aria-hidden="true" />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <JsonLd data={siteJsonLd} />
        {children}
        <ScrollReset />
        <ClickFlow />
      </body>
    </html>
  )
}
