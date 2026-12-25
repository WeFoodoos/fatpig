'use client'

import { useEffect } from 'react'

/**
 * Fades and lifts every `[data-reveal]` element as it enters the viewport. Elements already in
 * view are shown immediately, and reduced motion or missing observer support reveals everything
 * without animation so no content depends on scroll.
 */
export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    if (!elements.length) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const pending: HTMLElement[] = []
    const viewportHeight = window.innerHeight

    elements.forEach((element) => {
      if (element.getBoundingClientRect().top < viewportHeight * 0.92) {
        element.classList.add('is-visible')
      } else {
        pending.push(element)
      }
    })

    root.classList.add('reveal-ready')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' },
    )

    pending.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      root.classList.remove('reveal-ready')
    }
  }, [])

  return null
}
