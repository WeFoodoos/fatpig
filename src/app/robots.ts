import type { MetadataRoute } from 'next'
import { siteRoutes } from '@/lib/routes'
import { absoluteUrl, SITE_URL } from '@/lib/site-url'

/** `robots.txt`, generated from the route registry so opt-outs stay in one place. */
export default function robots(): MetadataRoute.Robots {
  const blocked = siteRoutes.filter((route) => !route.indexable).map((route) => route.path)

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      ...(blocked.length ? { disallow: blocked } : {}),
    },
    sitemap: absoluteUrl('/sitemap.xml'),
    host: new URL(SITE_URL).host,
  }
}
