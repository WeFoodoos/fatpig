import type { Metadata } from 'next'
import Link from 'next/link'
import { Layout } from '@/components/layout'
import { OG_IMAGE, SITE_NAME } from '@/lib/site'

const title = `Page not found | ${SITE_NAME}`
const description =
  'That page is not available. Head back to the Fatpig Fund homepage or read the pitch guide.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: true },
  openGraph: {
    title,
    description,
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_IN',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [OG_IMAGE],
  },
}

export default function NotFound() {
  return (
    <>
      <Layout mainClassName="legal">
        <h1>Page unavailable</h1>
        <p>
          We couldn’t find that page. <Link href="/">Go to the homepage</Link> or read the{' '}
          <Link href="/#pitch">pitch guide</Link>.
        </p>
      </Layout>
    </>
  )
}
