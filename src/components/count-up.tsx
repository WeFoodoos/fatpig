'use client'

import { useEffect, useRef, useState } from 'react'

const COUNTABLE = /^(\D*)(\d+)(.*)$/

type CountUpProps = {
  value: string
  duration?: number
  delay?: number
}

export function CountUp({ value, duration = 1400, delay = 0 }: CountUpProps) {
  const [display, setDisplay] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = ref.current
    const match = value.match(COUNTABLE)
    if (!element || !match) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const [, prefix, digits, suffix] = match
    const target = Number(digits)
    const format = (amount: number) => `${prefix}${amount}${suffix}`
    let frame = 0
    let timer: ReturnType<typeof setTimeout> | undefined

    const animate = () => {
      const startedAt = performance.now()
      const step = (now: number) => {
        const progress = Math.min((now - startedAt) / duration, 1)
        const eased = 1 - (1 - progress) ** 3
        setDisplay(format(Math.round(target * eased)))
        if (progress < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }

    setDisplay(format(0))

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        timer = setTimeout(animate, delay)
      },
      { threshold: 0.4 },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [value, duration, delay])

  return (
    <span ref={ref} className="count-up">
      {display}
    </span>
  )
}
