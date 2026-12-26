'use client'

import { useEffect, useRef } from 'react'

const COUNTABLE = /^(\D*)(\d+)(.*)$/

type CountUpProps = {
  value: string
  duration?: number
  delay?: number
}

/**
 * Counts the digits inside a stat value up from zero the first time it scrolls into view, e.g.
 * "48h". Prefix and suffix render as static text around the animated digits so the unit can be
 * styled separately. Values without digits, or with reduced motion requested, render unchanged.
 */
export function CountUp({ value, duration = 1400, delay = 0 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [, prefix = value, digits = '', suffix = ''] = value.match(COUNTABLE) ?? []

  useEffect(() => {
    const element = ref.current
    const match = value.match(COUNTABLE)
    if (!element || !match) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const [, , rawDigits] = match
    const target = Number(rawDigits)
    if (!Number.isFinite(target) || target <= 0) return

    let frame = 0
    let timer: ReturnType<typeof setTimeout> | undefined
    let started = false

    const animate = () => {
      const startedAt = performance.now()
      const step = (now: number) => {
        const progress = Math.min((now - startedAt) / duration, 1)
        if (progress < 1) {
          const eased = 1 - (1 - progress) ** 3
          element.textContent = String(Math.round(target * eased))
          frame = requestAnimationFrame(step)
          return
        }
        element.textContent = rawDigits
      }
      frame = requestAnimationFrame(step)
    }

    // Matches ScrollReveal's rootMargin (0px 0px -8% 0px) with threshold 0, so the count
    // always starts before the parent reveal fades in — no dependency on the band's height.
    const observer = new IntersectionObserver(
      (entries) => {
        if (started) return
        if (!entries.some((entry) => entry.isIntersecting)) {
          element.textContent = '0'
          return
        }
        started = true
        observer.disconnect()
        element.textContent = '0'
        timer = setTimeout(animate, delay)
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      element.textContent = rawDigits
    }
  }, [value, duration, delay])

  return (
    <>
      <span className="sr-only">{value}</span>
      <span className="count-up" aria-hidden="true">
        {prefix}
        <span ref={ref}>{digits}</span>
        {suffix ? <span className="count-up__unit">{suffix}</span> : null}
      </span>
    </>
  )
}
