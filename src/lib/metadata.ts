import type { Metadata } from 'next'
import { SITE_URL } from './site'

type PageMetadataInput = {
  title: string
  description: string
  path: string
  socialTitle: string
  socialDescription: string
}

export function buildPageMetadata({
  title,
  description,
  path,
  socialTitle,
  socialDescription,
}: PageMetadataInput): Metadata {
  const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      type: 'website',
      url,
    },
  }
}
