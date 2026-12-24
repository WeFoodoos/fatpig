import type { ReactNode } from 'react'
import Link from 'next/link'
import { LogoMark } from '@/components/logo-mark'
import { APPLY_HREF, SITE_NAME } from '@/lib/site'

export function SiteHeader({ children }: { children?: ReactNode }) {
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
          <Link href="/#faq">FAQ</Link>
          <Link className="cta" href={APPLY_HREF}>
            Apply
          </Link>
        </nav>
      </div>
      {children}
    </header>
  )
}
