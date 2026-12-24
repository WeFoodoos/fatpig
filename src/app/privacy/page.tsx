import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact-form'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy | Fatpig Fund',
  description:
    'Learn how Fatpig Fund handles founder information, Google Forms submissions and privacy requests.',
  path: '/privacy',
  socialTitle: 'Privacy Policy | Fatpig Fund',
  socialDescription:
    'Learn how Fatpig Fund handles founder information, Google Forms submissions and privacy requests.',
})

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal">
        <h1>Privacy Policy</h1>
        <p>Updated 24 December 2026</p>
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
          Applications will open on Google Forms. Opening a link alone does not submit a pitch.
          Review the fields and email collection notice on the form before submitting. Google
          processes information under its{' '}
          <a href="https://policies.google.com/privacy">Privacy Policy</a>.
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
          Forms. Contact requests are stored separately in the site database with your email,
          message and submission time so we can respond.
        </p>
        <h2>Retention and your choices</h2>
        <p>
          We keep records for as long as needed to review a pitch, handle follow-up questions or
          meet recordkeeping obligations. You can ask to access, correct or delete information,
          withdraw an application or raise a privacy concern. We may need to verify your identity
          before acting.
        </p>
        <h2 id="contact">Contact Fatpig Fund</h2>
        <p>
          For questions about these terms or your data, use the email associated with your request.
          Please don’t send pitches through this form.
        </p>
        <ContactForm />
      </main>
      <SiteFooter />
    </>
  )
}
