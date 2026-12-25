/**
 * JSON-LD schema.org builders. Each function returns a plain node; pages combine them with
 * `graphSchema` and render the result through `<JsonLd />`. Nodes reference each other by `@id`
 * so the Organization, WebSite and WebPage entities resolve into one graph.
 */

import { faqs } from './content'
import { indexableRoutes } from './routes'
import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME } from './site'
import { absoluteUrl, OG_IMAGE, SITE_LOGO, SITE_URL } from './site-url'

const organizationId = `${SITE_URL}/#organization`
const websiteId = `${SITE_URL}/#website`

/** `@id` of the BreadcrumbList node for `path`, referenced by `webPageSchema`. */
export function breadcrumbId(path: string) {
  return `${absoluteUrl(path)}#breadcrumb`
}

/** The single Organization entity (publisher for the site, pages and logo). */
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

/** The WebSite entity, including the primary navigation taken from `routes.ts`. */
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

/**
 * The WebPage node for `path`. Pass `breadcrumb: true` only when the same graph also renders
 * `breadcrumbSchema` for that page, so the dangling reference never ships on its own.
 */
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

/** FAQPage entity built from every entry in `content.ts`. */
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

/** BreadcrumbList for the trail ending at the last item (which supplies the node's `@id`). */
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

/** Wraps schema nodes into one `@graph` document ready for `<JsonLd />`. */
export function graphSchema(nodes: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  }
}
