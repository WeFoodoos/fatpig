/**
 * Google Analytics 4 helpers, safe to import from client components. The measurement ID is a
 * public build-time constant (`NEXT_PUBLIC_GA_MEASUREMENT_ID`) and every function is a silent
 * no-op when it is missing or malformed, so the site runs identically without analytics configured.
 */

import { APPLICATION_FORM_URL } from './site'

const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{4,}$/

/**
 * Validated GA4 measurement ID, or `null` when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is unset, empty or
 * not in `G-XXXXXXX` form. Keep the pattern in step with `next.config.mjs`, which uses the same
 * check to decide whether the CSP allows Google's script and beacon origins.
 */
export const GA_MEASUREMENT_ID: string | null = (() => {
  const value = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()
  return value && MEASUREMENT_ID_PATTERN.test(value) ? value : null
})()

export type AnalyticsParams = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

function currentPath(): string {
  return `${window.location.pathname}${window.location.search}`
}

/**
 * Returns `window.gtag`, installing the standard queueing stub on first use. gtag.js replaces the
 * stub when it loads and replays whatever is already queued in `dataLayer`.
 */
function getGtag(): ((...args: unknown[]) => void) | null {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID) return null
  window.dataLayer ??= []
  if (!window.gtag) {
    window.gtag = function gtag() {
      // gtag.js replays queued calls expecting an Arguments object, not a plain array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments)
    }
  }
  return window.gtag
}

/**
 * Sends the `js` and `config` commands. GA's automatic page_view is turned off because the App
 * Router swaps pages without a reload; `trackPageView` reports each route instead.
 */
export function initGoogleAnalytics(): void {
  const gtag = getGtag()
  if (!gtag || !GA_MEASUREMENT_ID) return
  gtag('js', new Date())
  gtag('config', GA_MEASUREMENT_ID, { send_page_view: false })
}

/** Sends one GA4 event, tagging it with the current route so reports can be segmented by page. */
export function trackEvent(name: string, params: AnalyticsParams = {}): void {
  const gtag = getGtag()
  if (!gtag) return
  const fields: AnalyticsParams = { page_path: currentPath(), ...params }
  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined) delete fields[key]
  }
  gtag('event', name, fields)
}

/** Reports a `page_view` for the current URL; called on first load and on every route change. */
export function trackPageView(): void {
  const gtag = getGtag()
  if (!gtag) return
  gtag('event', 'page_view', {
    page_location: window.location.href,
    page_path: currentPath(),
    page_title: document.title,
  })
}

export type CtaKind = 'apply' | 'faq' | 'email' | 'external' | 'internal'

/** Groups a CTA's resolved URL by what the button does, for the `cta_kind` event parameter. */
export function classifyCta(url: string): CtaKind {
  if (url.startsWith('mailto:')) return 'email'
  if (APPLICATION_FORM_URL && url.startsWith(APPLICATION_FORM_URL)) return 'apply'
  const parsed = new URL(url, window.location.origin)
  if (parsed.origin !== window.location.origin) return 'external'
  if (parsed.pathname === '/faq') return 'faq'
  return 'internal'
}
