'use client'

import { useEffect } from 'react'
import { NAVIGATE_EVENT } from '@/lib/events'

function announceNavigation() {
  window.dispatchEvent(new Event(NAVIGATE_EVENT))
}

function decodeHash(hash: string) {
  try {
    return decodeURIComponent(hash.slice(1))
  } catch {
    return hash.slice(1)
  }
}

/**
 * Handles in-page links across the site: smooth-scrolls to the target (the sticky header offset
 * comes from `scroll-padding-top`), updates the hash, moves focus for keyboard users and
 * announces the navigation. Route changes are left to Next's router. Mounted in the root layout.
 */
export function ScrollManager() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const anchor = (event.target as Element | null)?.closest?.('a[href]')
      if (!(anchor instanceof HTMLAnchorElement)) return
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return
      if (anchor.matches('[data-scroll-instant]')) return

      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (url.pathname !== window.location.pathname || url.search !== window.location.search) return

      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth'

      if (!url.hash || url.hash === '#') {
        event.preventDefault()
        event.stopPropagation()
        if (window.location.hash) window.history.pushState(null, '', url.pathname + url.search)
        window.scrollTo({ top: 0, behavior })
        announceNavigation()
        return
      }

      const target = document.getElementById(decodeHash(url.hash))
      if (!target) return

      event.preventDefault()
      // Stop the event before next/link's own click handler (which calls preventDefault and
      // jumps instantly) sees it. Capture phase runs before handlers bound on the anchor.
      event.stopPropagation()

      target.scrollIntoView({ behavior, block: 'start' })

      if (url.hash !== window.location.hash) {
        window.history.pushState(null, '', url.hash)
      }

      announceNavigation()

      if (target.getAttribute('aria-hidden') === 'true') return

      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1')
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
      }
      target.focus({ preventScroll: true })
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
