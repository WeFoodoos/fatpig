import type { ReactNode } from 'react'
import Link from 'next/link'
import { LogoMark } from '@/components/logo-mark'
import { APPLY_HREF, SITE_NAME } from '@/lib/site'

export function SiteHeader({ children, current }: { children?: ReactNode; current?: 'faq' }) {
  return (
    <header id="top">
      <div className="navline">
        <nav aria-label="Primary">
          <Link className="logo" href="/">
            <LogoMark />
            {SITE_NAME}
          </Link>
          <Link href="/#support">Support</Link>
          <Link href="/#pitch">Pitch guide</Link>
          <Link href="/faq" aria-current={current === 'faq' ? 'page' : undefined}>
            FAQ
          </Link>
          <a className="cta" href={APPLY_HREF} target="_blank" rel="noopener noreferrer">
            Apply
          </a>
        </nav>
      </div>
      {children}
    </header>
  )
}
