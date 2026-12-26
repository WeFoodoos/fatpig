'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'
import {
  GA_MEASUREMENT_ID,
  classifyCta,
  initGoogleAnalytics,
  trackEvent,
  trackPageView,
} from '@/lib/analytics'

/**
 * Google Analytics 4, mounted once in the root layout. Loads gtag.js, reports a page_view on first
 * load and on every App Router navigation, and tracks link clicks through one delegated listener:
 * `cta_click` for `[data-cta]` CTAs, `faq_topic_click` for `[data-faq-topic]` chips, `contact_click`
 * for other mailto links and `outbound_click` for other cross-origin links. Renders nothing when no
 * valid measurement ID is configured.
 */
export function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return null
  return <GoogleAnalyticsTag />
}

function GoogleAnalyticsTag() {
  const pathname = usePathname()
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    initGoogleAnalytics()
  }, [])

  // App Router navigations update the URL without a reload, so page_view is reported here.
  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    trackPageView()
  }, [pathname])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest('a[href]')
      if (!(anchor instanceof HTMLAnchorElement)) return

      const text = (anchor.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 100)

      const ctaId = anchor.dataset.cta
      if (ctaId) {
        trackEvent('cta_click', {
          cta_id: ctaId,
          cta_text: text,
          cta_kind: classifyCta(anchor.href),
        })
        return
      }

      const faqTopic = anchor.dataset.faqTopic
      if (faqTopic) {
        trackEvent('faq_topic_click', { topic: faqTopic })
        return
      }

      if (anchor.href.startsWith('mailto:')) {
        trackEvent('contact_click', { contact_text: text })
        return
      }

      const url = new URL(anchor.href)
      if (/^https?:$/.test(url.protocol) && url.origin !== window.location.origin) {
        trackEvent('outbound_click', { link_url: url.href, link_text: text })
      }
    }

    // Capture phase: ScrollManager stops propagation for in-page links before the bubble phase.
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return (
    <Script
      id="google-analytics"
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      strategy="afterInteractive"
    />
  )
}
