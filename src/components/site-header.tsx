'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { LogoMark } from '@/components/logo-mark'
import { APPLY_HREF, SITE_NAME } from '@/lib/site'

export function SiteHeader({ current }: { current?: 'faq' }) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let lastY = window.scrollY
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      const delta = y - lastY
      if (Math.abs(delta) < 6) return

      if (y < 96) {
        setHidden(false)
      } else if (delta > 0) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      lastY = y
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header id="top" className={hidden ? 'is-hidden' : undefined} onFocus={() => setHidden(false)}>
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
    </header>
  )
}
