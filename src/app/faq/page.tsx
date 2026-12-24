import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FaqAnswer } from '@/components/faq/faq-answer'
import { JsonLd } from '@/components/json-ld'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { faqTopics, faqs } from '@/lib/content'
import { buildPageMetadata } from '@/lib/metadata'
import {
  APPLY_HREF,
  CONTACT_EMAIL,
  CONTACT_HREF,
  CONTENT_LAST_UPDATED,
  CONTENT_LAST_UPDATED_LABEL,
} from '@/lib/site'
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

const faqGroups = faqTopics
  .map((topic) => ({
    ...topic,
    items: faqs.filter((faq) => faq.topic === topic.id),
  }))
  .filter((topic) => topic.items.length > 0)

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <SiteHeader current="faq" />
      <main className="faq-page" id="main-content">
        <nav className="faq-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Founder FAQ</span>
        </nav>

        <div className="faq-hero">
          <div className="faq-hero-copy">
            <p className="faq-page-kicker">Founder FAQ</p>
            <h1>Startup funding questions, answered.</h1>
            <p className="faq-page-lead">
              How much you can raise, who can apply, what to put in your pitch and what happens
              after you apply.
            </p>
            <p className="faq-hero-meta">
              <strong>{faqs.length} answers</strong>
              <span aria-hidden="true">·</span>
              <span>Updated {CONTENT_LAST_UPDATED_LABEL}</span>
            </p>
          </div>
          <div className="faq-hero-art">
            <Image
              src="/images/faq-desk-pig.webp"
              alt="Fatpig Fund mascot in round glasses at an answer desk, holding up a card with a question mark"
              width={1024}
              height={1024}
              priority
              sizes="(max-width: 640px) 34vw, clamp(190px, calc(100svh - 520px), 340px)"
            />
          </div>
        </div>

        <nav className="faq-topics" aria-label="FAQ topics">
          {faqGroups.map((topic) => (
            <a
              key={topic.id}
              href={`#${topic.id}`}
              aria-label={`${topic.label}, ${topic.items.length} answers`}
            >
              <span>{topic.label}</span>
              <span className="faq-topic-count" aria-hidden="true">
                {topic.items.length}
              </span>
            </a>
          ))}
        </nav>

        <div className="faq-groups">
          {faqGroups.map((topic) => (
            <section
              className="faq-group"
              id={topic.id}
              key={topic.id}
              aria-labelledby={`${topic.id}-title`}
            >
              <div className="faq-group-head">
                <h2 id={`${topic.id}-title`}>{topic.label}</h2>
                <p>{topic.description}</p>
              </div>
              <div className="faq-group-items">
                {topic.items.map((faq) => (
                  <article className="faq-page-item" key={faq.question}>
                    <h3>{faq.question}</h3>
                    <FaqAnswer text={faq.answer} />
                  </article>
                ))}
              </div>
            </section>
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
