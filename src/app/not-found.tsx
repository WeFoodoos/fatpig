import type { Metadata } from 'next'
import Link from 'next/link'
import { Layout } from '@/components/layout'

export const metadata: Metadata = {
  title: 'Page not found',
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
