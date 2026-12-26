import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Eye,
  FileSignature,
  HandCoins,
  MessageSquareText,
  UserRound,
} from 'lucide-react'
import { JsonLd } from '@/components/json-ld'
import { Layout } from '@/components/layout'
import { philosophyBelief, philosophyPrinciples } from '@/lib/content'
import { buildPageMetadata } from '@/lib/metadata'
import { APPLY_HREF, CONTACT_EMAIL, CONTACT_HREF, CONTENT_LAST_UPDATED } from '@/lib/site'
import { breadcrumbSchema, graphSchema, webPageSchema } from '@/lib/structured-data'

const title = 'Our Philosophy: Pre-seed Funding for Early-Stage Founders | Fatpig Fund'
const description =
  'Why Fatpig Fund backs early-stage founders in every sector with up to ₹25 lakh in pre-seed funding, plain-spoken answers and hands-on support beyond the cheque.'

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/philosophy',
  socialTitle: 'Our Philosophy | Fatpig Fund',
  socialDescription: description,
})

const philosophyJsonLd = graphSchema([
  webPageSchema({
    path: '/philosophy',
    name: title,
    description,
    dateModified: CONTENT_LAST_UPDATED,
    breadcrumb: true,
  }),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Our Philosophy', path: '/philosophy' },
  ]),
])

const principleIcons = [UserRound, MessageSquareText, HandCoins, FileSignature]

export default function PhilosophyPage() {
  return (
    <>
      <JsonLd data={philosophyJsonLd} />
      <Layout current="philosophy" mainClassName="philosophy-page">
        <section className="philosophy-hero" aria-labelledby="philosophy-title">
          <div className="philosophy-hero-copy">
            <p className="philosophy-kicker">Our philosophy</p>
            <h1 id="philosophy-title">Early money, honest answers, hands-on help.</h1>
            <p className="philosophy-lead">
              Fatpig Fund backs early-stage founders in every sector with pre-seed funding of up to
              ₹25 lakh — and practical help with the work that follows.
            </p>
            <div className="philosophy-hero-actions">
              <a
                className="cta"
                href={APPLY_HREF}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="philosophy_hero_apply"
              >
                Apply for funding
              </a>
              <Link className="guide-link" href="/faq" data-cta="philosophy_hero_faq">
                Read the FAQ
                <ArrowRight size={17} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="philosophy-hero-art">
            <Image
              src="/images/philosophy-pig.png"
              alt="Fatpig mascot in aviator goggles and a scarf standing on a cloud, holding up a compass"
              width={668}
              height={841}
              priority
              sizes="(max-width: 857px) 180px, (min-width: 1429px) 300px, 21vw"
            />
          </div>
        </section>

        <div className="philosophy-band">
          <section className="philosophy-statement" aria-labelledby="philosophy-statement-title">
            <p className="philosophy-kicker">What we believe</p>
            <h2 id="philosophy-statement-title">{philosophyBelief.statement}</h2>
            <div className="philosophy-statement-aside">
              <div className="philosophy-statement-label">
                <span className="philosophy-statement-icon" aria-hidden="true">
                  <Eye size={20} strokeWidth={2.5} aria-hidden="true" />
                </span>
                {philosophyBelief.label}
              </div>
              <p>{philosophyBelief.body}</p>
            </div>
          </section>
        </div>

        <section className="philosophy-principles" aria-labelledby="philosophy-principles-title">
          <div className="philosophy-principles-head">
            <p className="philosophy-kicker">Principles</p>
            <h2 id="philosophy-principles-title">Four rules we work by</h2>
            <p>How that belief shapes the way we read pitches and support founders.</p>
          </div>
          <div className="philosophy-list">
            {philosophyPrinciples.map((principle, index) => {
              const Icon = principleIcons[index] ?? UserRound
              return (
                <article key={principle.title}>
                  <span className="philosophy-list-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="philosophy-cta" aria-labelledby="philosophy-cta-title">
          <div>
            <h2 id="philosophy-cta-title">Tell us what you’re building.</h2>
            <p>
              Applications are open to early-stage founders in every sector. Questions? Email{' '}
              <a href={CONTACT_HREF} data-cta="philosophy_cta_email">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
          <div className="philosophy-cta-actions">
            <a
              className="cta"
              href={APPLY_HREF}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="philosophy_cta_apply"
            >
              Apply for funding
            </a>
            <Link className="guide-link" href="/faq" data-cta="philosophy_cta_faq">
              Read the FAQ
            </Link>
          </div>
        </section>
      </Layout>
    </>
  )
}
