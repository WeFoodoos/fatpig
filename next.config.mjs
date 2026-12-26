import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js'

/**
 * Next.js config: response security headers (CSP, HSTS, frame and permission policies),
 * long-lived image caching and the image formats the mascot art is served in.
 *
 * @param {string} phase
 * @returns {import('next').NextConfig}
 */
export default function nextConfig(phase) {
  // The config phase is reliable even when NODE_ENV is unset (e.g. `next start` locally),
  // whereas NODE_ENV !== 'production' could leak 'unsafe-eval' into a production server.
  const isDev = phase === PHASE_DEVELOPMENT_SERVER

  // Google Analytics 4 (src/lib/analytics.ts) loads gtag.js from googletagmanager.com and sends
  // hits to *.google-analytics.com. Those origins are only allowed when a well-formed measurement
  // ID is configured, so deployments without one keep the tighter policy. Keep this pattern in
  // step with MEASUREMENT_ID_PATTERN in src/lib/analytics.ts.
  const gaEnabled = /^G-[A-Z0-9]{4,}$/.test(
    (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '').trim(),
  )
  const gaScriptSource = gaEnabled ? ['https://www.googletagmanager.com'] : []
  const gaBeaconSources = gaEnabled
    ? ['https://*.google-analytics.com', 'https://*.googletagmanager.com']
    : []
  const gaConnectSources = gaEnabled
    ? [
        'https://*.google-analytics.com',
        'https://*.analytics.google.com',
        'https://*.googletagmanager.com',
      ]
    : []

  // Next.js streams hydration data through inline <script> tags, so script-src keeps
  // 'unsafe-inline'. Nonces would force every page to render dynamically per request.
  const contentSecurityPolicy = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-src 'none'",
    "manifest-src 'self'",
    ['img-src', "'self'", 'data:', ...gaBeaconSources].join(' '),
    "style-src 'self' 'unsafe-inline'",
    [
      'script-src',
      "'self'",
      "'unsafe-inline'",
      ...(isDev ? ["'unsafe-eval'"] : []),
      ...gaScriptSource,
    ].join(' '),
    "font-src 'self'",
    ['connect-src', "'self'", ...gaConnectSources].join(' '),
    "frame-ancestors 'self'",
    "form-action 'self'",
  ].join('; ')

  return {
    poweredByHeader: false,
    images: {
      formats: ['image/avif', 'image/webp'],
      // Optimised images are content-addressed, so they can be cached for 31 days.
      minimumCacheTTL: 2678400,
      deviceSizes: [640, 828, 1080, 1920],
    },
    async headers() {
      return [
        {
          source: '/:path*',
          headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
            { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
            { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
            { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
            {
              key: 'Permissions-Policy',
              value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
            },
            { key: 'Content-Security-Policy', value: contentSecurityPolicy },
          ],
        },
        {
          source: '/images/:path*',
          headers: [
            {
              key: 'Cache-Control',
              value: 'public, max-age=604800, stale-while-revalidate=2592000',
            },
          ],
        },
      ]
    },
  }
}
