/**
 * Metadata builders shared by every page: canonical URL, Open Graph, Twitter card and robots.
 */

import type { Metadata } from 'next'
import { SITE_NAME } from './site'
import { absoluteUrl, OG_IMAGE } from './site-url'

type PageMetadataInput = {
  /** Full document title (used verbatim, bypassing the root layout's title template). */
  title: string
  description: string
  path: string
  /** Shorter title for social cards, where the full title would be truncated. */
  socialTitle: string
  socialDescription: string
}

export const indexableRobots: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
}

/** Builds the complete `<head>` metadata for an indexable page at `path`. */
export function buildPageMetadata({
  title,
  description,
  path,
  socialTitle,
  socialDescription,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path)
  const isHome = path === '/'

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      // The site-wide llms.txt files describe the whole site, so they are only an
      // alternate representation of the homepage — not of every page.
      ...(isHome
        ? {
            types: {
              'text/markdown': [
                { url: absoluteUrl('/llms.txt'), title: 'LLM-readable site summary' },
                { url: absoluteUrl('/llms-full.txt'), title: 'LLM-readable full site reference' },
              ],
            },
          }
        : {}),
    },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      type: 'website',
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: socialDescription,
      images: [OG_IMAGE],
    },
    robots: indexableRobots,
  }
}
