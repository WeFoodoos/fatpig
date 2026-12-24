import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/json-ld'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { faqs } from '@/lib/content'
import { buildPageMetadata } from '@/lib/metadata'
import { APPLY_HREF, CONTACT_EMAIL, CONTACT_HREF, CONTENT_LAST_UPDATED } from '@/lib/site'
import { breadcrumbSchema, faqPageSchema, graphSchema, webPageSchema } from '@/lib/structured-data'

const title = 'Startup Funding FAQ for Early-Stage Founders | Fatpig Fund'
const description =
  'Answers on how much Fatpig Fund invests, who can apply, what to prepare for a pitch, support beyond funding and how to apply for startup funding.'

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/faq',
  socialTitle: 'Startup Funding FAQ | Fatpig Fund',
  socialDescription: description,
})

const faqJsonLd = graphSchema([
  webPageSchema({
    path: '/faq',
    name: title,
    description,
    dateModified: CONTENT_LAST_UPDATED,
  }),
  faqPageSchema('/faq'),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Founder FAQ', path: '/faq' },
  ]),
])

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <SiteHeader />
      <main className="faq-page" id="main-content">
        <nav className="faq-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Founder FAQ</span>
        </nav>
        <p className="faq-page-kicker">Founder FAQ</p>
        <h1>Startup funding questions, answered.</h1>
        <p className="faq-page-lead">
          How much you can raise, who can apply, what to put in your pitch and what happens after
          you apply.
        </p>
        <div className="faq-page-list">
          {faqs.map((faq) => (
            <article className="faq-page-item" key={faq.question}>
              <h2>{faq.question}</h2>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
        <section className="faq-page-cta" aria-labelledby="faq-page-cta-title">
          <div>
            <h2 id="faq-page-cta-title">Ready to pitch?</h2>
            <p>
              Applications are open. Shape your answer with the pitch guide, then apply for
              funding. Questions can go to <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>.
            </p>
          </div>
          <div className="faq-page-actions">
            <Link className="cta" href="/#pitch">
              Read the pitch guide
            </Link>
            <a className="guide-link" href={APPLY_HREF} target="_blank" rel="noopener noreferrer">
              Apply for funding
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
