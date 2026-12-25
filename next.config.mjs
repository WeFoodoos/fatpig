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

  // Next.js streams hydration data through inline <script> tags, so script-src keeps
  // 'unsafe-inline'. Nonces would force every page to render dynamically per request.
  const contentSecurityPolicy = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-src 'none'",
    "manifest-src 'self'",
    "img-src 'self' data:",
    "style-src 'self' 'unsafe-inline'",
    isDev ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'" : "script-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "connect-src 'self'",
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
