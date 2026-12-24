import type { MetadataRoute } from 'next'
import { absoluteUrl, CONTENT_LAST_UPDATED, LEGAL_LAST_UPDATED } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const contentDate = new Date(`${CONTENT_LAST_UPDATED}T00:00:00.000Z`)
  const legalDate = new Date(`${LEGAL_LAST_UPDATED}T00:00:00.000Z`)

  return [
    {
      url: absoluteUrl('/'),
      lastModified: contentDate,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: absoluteUrl('/faq'),
      lastModified: contentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: absoluteUrl('/terms'),
      lastModified: legalDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: absoluteUrl('/privacy'),
      lastModified: legalDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
