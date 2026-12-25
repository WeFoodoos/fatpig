import type { MetadataRoute } from 'next'
import { indexableRoutes } from '@/lib/routes'
import { absoluteUrl } from '@/lib/site-url'

/** `sitemap.xml`, including each route's `lastModified` date and image list. */
export default function sitemap(): MetadataRoute.Sitemap {
  return indexableRoutes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: new Date(`${route.lastModified}T00:00:00.000Z`),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    images: route.images.map((image) => absoluteUrl(image)),
  }))
}
