import type { Metadata } from 'next'
import { JsonLd } from '@/components/json-ld'
import { Layout } from '@/components/layout'
import { buildPageMetadata } from '@/lib/metadata'
import {
  CONTACT_EMAIL,
  CONTACT_HREF,
  LEGAL_LAST_UPDATED,
  LEGAL_LAST_UPDATED_LABEL,
} from '@/lib/site'
import { breadcrumbSchema, graphSchema, webPageSchema } from '@/lib/structured-data'

const title = 'Privacy Policy | Fatpig Fund'
const description =
  'How Fatpig Fund handles founder information, Google Forms application responses, hosting logs, analytics and privacy requests.'

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/privacy',
  socialTitle: title,
  socialDescription: description,
})

const privacyJsonLd = graphSchema([
  webPageSchema({
    path: '/privacy',
    name: title,
    description,
    dateModified: LEGAL_LAST_UPDATED,
    breadcrumb: true,
  }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy' },
  ]),
])

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={privacyJsonLd} />
      <Layout mainClassName="legal">
        <h1>Privacy Policy</h1>
        <p>Updated {LEGAL_LAST_UPDATED_LABEL}</p>
        <p>
          Fatpig Fund is the data fiduciary for the information described here. This policy explains
          how we handle information from website visitors and founders seeking pre-seed funding.
        </p>
        <h2>When you visit</h2>
        <p>
          Our hosting providers may process technical details such as your IP address, browser
          information and request times to deliver and secure the site. We count page views with
          cookieless analytics (Vercel Web Analytics) that does not set cookies, profile you or
          follow you across other sites.
        </p>
        <p>
          When we have configured a Google Analytics measurement ID, we also use Google Analytics 4
          to understand which pages founders read and which funding links they open. It sets
          first-party cookies named _ga and _ga_ID, and sends page views, link clicks, an
          approximate location, device details and your IP address to Google. We use it only for
          aggregate traffic reporting, not for advertising, and the site works the same when no
          measurement ID is configured. You can block cookies in your browser or install Google’s{' '}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            target="_blank"
            rel="noopener noreferrer"
          >
            opt-out browser add-on
          </a>
          .
        </p>
        <h2>When you apply</h2>
        <p>
          Applications are submitted through Google Forms. Opening a link alone does not submit a
          pitch. Review the fields and email collection notice on the form before submitting. Google
          processes information under its{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          .
        </p>
        <p>
          We use the details you submit, such as your name, email, startup information and pitch
          links, only to evaluate your application, follow up with you and keep records of our
          funding decisions. We do not sell your information. Please omit confidential material and
          sensitive personal details.
        </p>
        <h2>Sharing and storage</h2>
        <p>
          People reviewing applications for Fatpig Fund and service providers supporting our forms
          and hosting may process your information. Application responses are stored through Google
          Forms. Like most online services, these providers may process data on servers outside
          India.
        </p>
        <h2>How long we keep it</h2>
        <p>
          We keep application details for as long as needed to review a pitch, handle follow-up
          questions and keep reasonable records of funding decisions. If your application does not
          proceed, we delete it sooner unless we need it for a legal or recordkeeping obligation.
        </p>
        <h2>Your rights</h2>
        <p>
          Under India’s Digital Personal Data Protection Act, 2023, you can ask us to access,
          correct or erase your personal data, withdraw your consent to our using it, or nominate
          someone to act on your behalf. You can also raise a grievance with us about how your data
          is handled. Email <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a> and we will respond within a
          reasonable time; we may need to verify your identity before acting.
        </p>
        <p>
          If a concern is not resolved, you can approach the Data Protection Board of India. You can
          also withdraw an application at any time by emailing us.
        </p>
      </Layout>
    </>
  )
}
