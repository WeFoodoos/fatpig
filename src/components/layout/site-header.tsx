'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SiteLogo } from './logo'
import { NAVIGATE_EVENT } from '@/lib/events'
import { APPLY_HREF } from '@/lib/site'

/** Page that should be marked `aria-current="page"` in the header navigation. */
export type HeaderSection = 'philosophy' | 'faq'

type NavItem = {
  href: string
  label: string
  /** Set only for items that are a page of their own (as opposed to a homepage anchor). */
  section: HeaderSection
}

// One list feeds both the desktop links and the mobile panel so they can never diverge.
const NAV_ITEMS: NavItem[] = [
  { href: '/philosophy', label: 'Our Philosophy', section: 'philosophy' },
  { href: '/faq', label: 'FAQ', section: 'faq' },
]

/**
 * Sticky header with brand link, primary navigation and the Apply CTA. It hides on scroll down,
 * reappears on scroll up or focus, and collapses the links into a menu panel below 580px.
 */
export function SiteHeader({ current }: { current?: HeaderSection }) {
  const [hidden, setHidden] = useState(false)
  // Store the path the menu was opened on, so a route change closes it without an effect.
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const menuOpen = menuOpenPath === pathname

  const closeMenu = useCallback(() => setMenuOpenPath(null), [])

  const ariaCurrent = (item: NavItem) => (item.section === current ? 'page' : undefined)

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

    // Above 580px the toggle is hidden, so close the panel if the viewport grows past it.
    const desktop = window.matchMedia('(min-width: 581px)')
    const onBreakpoint = () => {
      if (desktop.matches) closeMenu()
    }
    desktop.addEventListener('change', onBreakpoint)
    return () => desktop.removeEventListener('change', onBreakpoint)
  }, [menuOpen, closeMenu])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      closeMenu()
      toggleRef.current?.focus()
    }

    // Any press outside the header (the page showing around the open panel) dismisses the menu.
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) closeMenu()
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen, closeMenu])

  return (
    <header
      ref={headerRef}
      className={hidden ? 'is-hidden' : undefined}
      onFocus={() => setHidden(false)}
    >
      <div className="navline">
        <nav aria-label="Primary">
          <SiteLogo />
          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} aria-current={ariaCurrent(item)}>
                {item.label}
              </Link>
            ))}
          </div>
          <a
            className="cta"
            href={APPLY_HREF}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="header_apply"
          >
            Apply
          </a>
          <button
            ref={toggleRef}
            type="button"
            className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpenPath(menuOpen ? null : pathname)}
          >
            <span className="menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </nav>
        <div
          className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
          id="mobile-menu"
          inert={!menuOpen}
        >
          <div className="mobile-menu-inner">
            <div className="mobile-menu-panel">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={ariaCurrent(item)}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}
              <a
                className="mobile-apply"
                href={APPLY_HREF}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="header_mobile_apply"
                onClick={closeMenu}
              >
                Apply
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
