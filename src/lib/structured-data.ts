import { faqs } from './content'
import { indexableRoutes } from './routes'
import {
  absoluteUrl,
  CONTACT_EMAIL,
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_LOGO,
  SITE_NAME,
  SITE_URL,
} from './site'

const organizationId = `${SITE_URL}/#organization`
const websiteId = `${SITE_URL}/#website`

export function breadcrumbId(path: string) {
  return `${absoluteUrl(path)}#breadcrumb`
}

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': organizationId,
    name: SITE_NAME,
    url: absoluteUrl('/'),
    description: SITE_DESCRIPTION,
    email: CONTACT_EMAIL,
    contactPoint: {
      '@type': 'ContactPoint',
      email: CONTACT_EMAIL,
      contactType: 'general enquiries',
    },
    logo: {
      '@type': 'ImageObject',
      url: SITE_LOGO.url,
      width: SITE_LOGO.width,
      height: SITE_LOGO.height,
      caption: SITE_LOGO.alt,
    },
    image: {
      '@type': 'ImageObject',
      url: OG_IMAGE.url,
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
      caption: OG_IMAGE.alt,
    },
  }
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    url: absoluteUrl('/'),
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: 'en-IN',
    publisher: { '@id': organizationId },
    siteNavigationElement: indexableRoutes
      .filter((route) => route.inSiteNav)
      .map((route) => ({
        '@type': 'SiteNavigationElement',
        name: route.name,
        url: absoluteUrl(route.path),
      })),
  }
}

export function webPageSchema({
  path,
  name,
  description,
  dateModified,
  breadcrumb = false,
}: {
  path: string
  name: string
  description: string
  dateModified?: string
  breadcrumb?: boolean
}) {
  const url = absoluteUrl(path)

  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    publisher: { '@id': organizationId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE.url,
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
      caption: OG_IMAGE.alt,
    },
    ...(breadcrumb ? { breadcrumb: { '@id': breadcrumbId(path) } } : {}),
    ...(dateModified ? { dateModified } : {}),
  }
}

export function faqPageSchema(path = '/faq') {
  const url = absoluteUrl(path)

  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    inLanguage: 'en-IN',
    isPartOf: { '@id': websiteId },
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const current = items[items.length - 1]

  return {
    '@type': 'BreadcrumbList',
    '@id': current ? breadcrumbId(current.path) : undefined,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function graphSchema(nodes: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  }
}
