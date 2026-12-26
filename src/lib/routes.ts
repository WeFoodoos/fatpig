/**
 * Single registry of public routes. Everything crawler-facing is generated from this list:
 * `sitemap.ts`, `robots.ts`, the WebSite JSON-LD navigation, and `/llms.txt` / `/llms-full.txt`.
 * Add a page here and its SEO surface updates everywhere.
 */

import { CONTENT_LAST_UPDATED, LEGAL_LAST_UPDATED } from './site'
import { OG_IMAGE_PATH } from './site-url'

type ChangeFrequency = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'

export type SiteRoute = {
  path: string
  name: string
  description: string
  lastModified: string
  changeFrequency: ChangeFrequency
  priority: number
  indexable: boolean
  /** Listed in the WebSite structured-data navigation (primary top-level pages only). */
  inSiteNav: boolean
  images: string[]
}

export const siteRoutes: SiteRoute[] = [
  {
    path: '/',
    name: 'Home',
    description:
      'funding overview, eligibility, process, support, about the fund and sectors, application status.',
    lastModified: CONTENT_LAST_UPDATED,
    changeFrequency: 'monthly',
    priority: 1,
    indexable: true,
    inSiteNav: true,
    images: [
      OG_IMAGE_PATH,
      '/images/support-pig.png',
      '/images/fund-pig.png',
      '/images/faq-pig.png',
      '/images/cta-pig.png',
    ],
  },
  {
    path: '/philosophy',
    name: 'Our Philosophy',
    description:
      'what Fatpig Fund believes about early-stage founders, plain pitches, hands-on support beyond funding and an honest application process.',
    lastModified: CONTENT_LAST_UPDATED,
    changeFrequency: 'monthly',
    priority: 0.7,
    indexable: true,
    inSiteNav: true,
    images: [OG_IMAGE_PATH, '/images/philosophy-pig.png'],
  },
  {
    path: '/faq',
    name: 'Founder FAQ',
    description:
      'how much funding is available, who can apply, what to prepare for a pitch, support beyond funding and how to apply.',
    lastModified: CONTENT_LAST_UPDATED,
    changeFrequency: 'monthly',
    priority: 0.8,
    indexable: true,
    inSiteNav: true,
    images: [OG_IMAGE_PATH, '/images/faq-answer-pig.webp'],
  },
  {
    path: '/terms',
    name: 'Terms of Use',
    description: 'rules for using the site and applying for funding.',
    lastModified: LEGAL_LAST_UPDATED,
    changeFrequency: 'yearly',
    priority: 0.3,
    indexable: true,
    inSiteNav: false,
    images: [OG_IMAGE_PATH],
  },
  {
    path: '/privacy',
    name: 'Privacy Policy',
    description: 'how founder information and application responses are handled.',
    lastModified: LEGAL_LAST_UPDATED,
    changeFrequency: 'yearly',
    priority: 0.3,
    indexable: true,
    inSiteNav: false,
    images: [OG_IMAGE_PATH],
  },
]

export const indexableRoutes = siteRoutes.filter((route) => route.indexable)
