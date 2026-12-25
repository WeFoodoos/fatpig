import type { Metadata } from 'next'
import { absoluteUrl, OG_IMAGE, SITE_NAME } from './site'

type PageMetadataInput = {
  title: string
  description: string
  path: string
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
