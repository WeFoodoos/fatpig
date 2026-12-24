import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { buildPageMetadata } from '@/lib/metadata'
import { CONTACT_HREF } from '@/lib/site'

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Use | Fatpig Fund',
  description:
    'Read the terms for using Fatpig Fund’s website and applying for early-stage startup funding.',
  path: '/terms',
  socialTitle: 'Terms of Use | Fatpig Fund',
  socialDescription:
    'Read the terms for using Fatpig Fund’s website and applying for early-stage startup funding.',
})

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal">
        <h1>Terms of Use</h1>
        <p>Updated 24 December 2026</p>
        <p>
          These terms cover your use of the Fatpig Fund website and any application you send
          through a form linked here.
        </p>
        <h2>Applying for funding</h2>
        <p>
          Fatpig Fund considers early-stage startups for funding. Applying does not guarantee a
          response, meeting or investment. Only a separate agreement signed by the parties can
          commit either side to an investment.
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
          <a href="https://policies.google.com/terms">terms</a> also apply. Our{' '}
          <Link href="/privacy">Privacy Policy</Link> explains how we handle information.
        </p>
        <h2>Changes and questions</h2>
        <p>
          We’ll post changes here with a revised date. If you have a question,{' '}
          <a href={CONTACT_HREF}>contact Fatpig Fund</a>.
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
