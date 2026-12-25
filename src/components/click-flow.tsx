'use client'

import { useCallback, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

const INTERACTIVE_SELECTOR = 'a[href], button, [role="button"]'
const RIPPLE_LIFETIME = 620

/**
 * Interaction flourish mounted once in the root layout: a rose ripple on press and a top loading
 * bar while a navigation or form link is being followed. Both stay silent under reduced motion.
 */
export function ClickFlow() {
  const pathname = usePathname()
  const barRef = useRef<HTMLSpanElement>(null)
  const activeRef = useRef(false)
  const finishTimer = useRef<number | null>(null)
  const resetTimer = useRef<number | null>(null)

  const clearTimers = useCallback(() => {
    if (finishTimer.current !== null) {
      window.clearTimeout(finishTimer.current)
      finishTimer.current = null
    }
    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current)
      resetTimer.current = null
    }
  }, [])

  const startFlow = useCallback(() => {
    const bar = barRef.current
    if (!bar) return
    clearTimers()
    activeRef.current = true
    bar.style.transition = 'none'
    bar.style.width = '0%'
    bar.style.opacity = '1'
    // Force layout so the width transition restarts from 0% on rapid clicks.
    void bar.offsetWidth
    bar.style.transition = 'width 1.1s cubic-bezier(.22,.61,.36,1)'
    bar.style.width = '78%'
    bar.classList.add('is-flowing')
  }, [clearTimers])

  const finishFlow = useCallback((delay = 0) => {
    if (!activeRef.current) return
    const bar = barRef.current
    if (!bar) return
    activeRef.current = false
    if (finishTimer.current !== null) window.clearTimeout(finishTimer.current)
    finishTimer.current = window.setTimeout(() => {
      bar.classList.remove('is-flowing')
      bar.style.transition = 'width .2s ease-out, opacity .24s ease .1s'
      bar.style.width = '100%'
      bar.style.opacity = '0'
      resetTimer.current = window.setTimeout(() => {
        bar.style.transition = 'none'
        bar.style.width = '0%'
      }, 420)
    }, delay)
  }, [])

  useEffect(() => {
    finishFlow(0)
  }, [pathname, finishFlow])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lastPointerType = ''

    const spawnRipple = (x: number, y: number) => {
      if (reducedMotion.matches) return
      const ripple = document.createElement('span')
      ripple.className = 'click-ripple'
      ripple.setAttribute('aria-hidden', 'true')
      ripple.style.left = `${x}px`
      ripple.style.top = `${y}px`
      document.body.appendChild(ripple)
      window.setTimeout(() => ripple.remove(), RIPPLE_LIFETIME)
    }

    const onPointerDown = (event: PointerEvent) => {
      lastPointerType = event.pointerType
      if (event.button !== 0) return
      // Taps spawn their ripple on click instead, since a scroll drag never fires click on iOS.
      if (event.pointerType === 'touch') return
      const target = (event.target as Element | null)?.closest(INTERACTIVE_SELECTOR)
      if (!target) return
      spawnRipple(event.clientX, event.clientY)
    }

    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest(INTERACTIVE_SELECTOR)
      if (!target) return
      if (target instanceof HTMLButtonElement && target.disabled) return
      if (target.getAttribute('aria-disabled') === 'true') return

      if (event.detail === 0) {
        const rect = target.getBoundingClientRect()
        spawnRipple(rect.left + rect.width / 2, rect.top + rect.height / 2)
      } else if (lastPointerType === 'touch') {
        spawnRipple(event.clientX, event.clientY)
      }

      if (reducedMotion.matches) return

      startFlow()

      if (target.matches('a[href]')) {
        const anchor = target as HTMLAnchorElement
        const rawHref = anchor.getAttribute('href') ?? ''
        const isExternal =
          anchor.target === '_blank' ||
          anchor.hasAttribute('download') ||
          /^(mailto:|tel:)/.test(rawHref)

        if (isExternal) {
          finishFlow(360)
          return
        }

        const url = new URL(anchor.href, window.location.href)
        const isSamePage =
          url.origin === window.location.origin &&
          url.pathname === window.location.pathname &&
          url.search === window.location.search

        if (rawHref.startsWith('#') || isSamePage) {
          finishFlow(380)
          return
        }

        // Route changes complete the flow via the pathname effect; this is a safety net.
        finishFlow(1200)
        return
      }

      finishFlow(420)
    }

    const onHashChange = () => finishFlow(0)

    document.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('click', onClick, true)
    window.addEventListener('hashchange', onHashChange)

    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('hashchange', onHashChange)
      clearTimers()
    }
  }, [clearTimers, finishFlow, startFlow])

  return <span ref={barRef} className="click-flow-bar" aria-hidden="true" />
}
