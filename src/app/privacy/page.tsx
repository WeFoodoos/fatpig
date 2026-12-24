import type { Metadata } from 'next'
import { JsonLd } from '@/components/json-ld'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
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
  'How Fatpig Fund handles founder information, Google Forms application responses, hosting logs and privacy requests.'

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
      <SiteHeader />
      <main className="legal" id="main-content">
        <h1>Privacy Policy</h1>
        <p>Updated {LEGAL_LAST_UPDATED_LABEL}</p>
        <p>
          This policy explains how Fatpig Fund handles information from website visitors and
          founders seeking early-stage funding.
        </p>
        <h2>When you visit</h2>
        <p>
          Our hosting providers may process technical details such as your IP address, browser
          information and request times to deliver and secure the site. This page does not add
          advertising trackers or analytics cookies.
        </p>
        <h2>When you apply</h2>
        <p>
          Applications are submitted through Google Forms. Opening a link alone does not submit a pitch.
          Review the fields and email collection notice on the form before submitting. Google
          processes information under its{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          .
        </p>
        <p>
          We use the details you submit, such as your name, email, startup information and pitch
          links, to evaluate your application and follow up. Please omit confidential material and
          sensitive personal details.
        </p>
        <h2>Access and storage</h2>
        <p>
          People reviewing applications for Fatpig Fund and service providers supporting our forms
          and hosting may process your information. Application responses are stored through Google
          Forms.
        </p>
        <h2>Retention and your choices</h2>
        <p>
          We keep records for as long as needed to review a pitch, handle follow-up questions or
          meet recordkeeping obligations. You can ask to access, correct or delete information,
          withdraw an application or raise a privacy concern by emailing{' '}
          <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>. We may need to verify your identity before
          acting.
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
