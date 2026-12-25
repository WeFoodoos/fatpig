import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/json-ld'
import { Layout } from '@/components/layout'
import { buildPageMetadata } from '@/lib/metadata'
import { CONTACT_HREF, LEGAL_LAST_UPDATED, LEGAL_LAST_UPDATED_LABEL } from '@/lib/site'
import { breadcrumbSchema, graphSchema, webPageSchema } from '@/lib/structured-data'

const title = 'Terms of Use | Fatpig Fund'
const description =
  'Terms for using the Fatpig Fund website and applying for pre-seed startup funding of up to ₹25 lakh.'

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/terms',
  socialTitle: title,
  socialDescription: description,
})

const termsJsonLd = graphSchema([
  webPageSchema({
    path: '/terms',
    name: title,
    description,
    dateModified: LEGAL_LAST_UPDATED,
    breadcrumb: true,
  }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Terms of Use', path: '/terms' },
  ]),
])

export default function TermsPage() {
  return (
    <>
      <JsonLd data={termsJsonLd} />
      <Layout mainClassName="legal">
        <h1>Terms of Use</h1>
        <p>Updated {LEGAL_LAST_UPDATED_LABEL}</p>
        <p>
          These terms cover your use of the Fatpig Fund website and any application you send through
          a form linked here.
        </p>
        <h2>Applying for funding</h2>
        <p>
          Fatpig Fund considers early-stage startups for pre-seed funding. We aim to reply within 48
          hours, but applying does not guarantee a response, meeting or investment. Only a separate
          agreement signed by the parties can commit either side to an investment.
        </p>
        <h2>What you share</h2>
        <p>
          Provide accurate information and only submit material you have permission to share. You
          keep ownership of your work. You allow Fatpig Fund to review it and discuss it with you
          for the purpose of evaluating your application.
        </p>
        <p>
          Submitting a pitch does not create a confidentiality agreement. Leave out trade secrets,
          financial account details and personal information about others.
        </p>
        <h2>Using this site</h2>
        <p>
          Do not impersonate another person, send spam or try to access someone else’s information.
          The site provides general information for founders. It does not offer investment, tax or
          legal advice.
        </p>
        <h2>External services</h2>
        <p>
          When you follow a link to Google Forms, Google’s own{' '}
          <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
            terms
          </a>{' '}
          also apply. Our <Link href="/privacy">Privacy Policy</Link> explains how we handle
          information.
        </p>
        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of India, and any dispute arising from them is
          subject to the courts of India.
        </p>
        <h2>Changes and questions</h2>
        <p>
          We’ll post changes here with a revised date. If you have a question,{' '}
          <a href={CONTACT_HREF}>contact Fatpig Fund</a>.
        </p>
      </Layout>
    </>
  )
}
