'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { LogoMark } from './logo-mark'
import { NAVIGATE_EVENT } from '@/lib/events'
import { APPLY_HREF, SITE_NAME } from '@/lib/site'

export function SiteHeader({ current }: { current?: 'faq' }) {
  const [hidden, setHidden] = useState(false)
  // Store the path the menu was opened on, so a route change closes it without an effect.
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const menuOpen = menuOpenPath === pathname

  const closeMenu = useCallback(() => setMenuOpenPath(null), [])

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

  useEffect(() => {
    // ScrollManager handles same-page hash links in the capture phase and stops the click
    // before it reaches React, so it announces handled navigations through this event.
    window.addEventListener(NAVIGATE_EVENT, closeMenu)
    return () => window.removeEventListener(NAVIGATE_EVENT, closeMenu)
  }, [closeMenu])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      closeMenu()
      toggleRef.current?.focus()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen, closeMenu])

  return (
    <header className={hidden ? 'is-hidden' : undefined} onFocus={() => setHidden(false)}>
      <div className="navline">
        <nav aria-label="Primary">
          <Link className="logo" href="/">
            <LogoMark />
            {SITE_NAME}
          </Link>
          <div className="nav-links">
            <Link href="/#support">Support</Link>
            <Link href="/#pitch">Pitch guide</Link>
            <Link href="/faq" aria-current={current === 'faq' ? 'page' : undefined}>
              FAQ
            </Link>
          </div>
          <a className="cta" href={APPLY_HREF} target="_blank" rel="noopener noreferrer">
            Apply
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpenPath(menuOpen ? null : pathname)}
          >
            {menuOpen ? (
              <X size={20} strokeWidth={2.5} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={2.5} aria-hidden="true" />
            )}
          </button>
        </nav>
        {menuOpen ? (
          <div className="mobile-menu" id="mobile-menu">
            <Link href="/#support" onClick={closeMenu}>
              Support
            </Link>
            <Link href="/#pitch" onClick={closeMenu}>
              Pitch guide
            </Link>
            <Link
              href="/faq"
              aria-current={current === 'faq' ? 'page' : undefined}
              onClick={closeMenu}
            >
              FAQ
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  )
}
