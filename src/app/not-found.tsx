import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Page not found',
}

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="legal" id="main-content">
        <h1>Page unavailable</h1>
        <p>
          We couldn’t find that page. <Link href="/">Go to the homepage</Link> or read the{' '}
          <Link href="/#pitch">pitch guide</Link>.
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
