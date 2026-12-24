import type { Metadata } from 'next'
import { ApplySection } from '@/components/home/apply-section'
import { FaqSection } from '@/components/home/faq-section'
import { Hero } from '@/components/home/hero'
import { Overview } from '@/components/home/overview'
import { PitchGuide } from '@/components/home/pitch-guide'
import { StatsBand } from '@/components/home/stats-band'
import { SupportSection } from '@/components/home/support-section'
import { JsonLd } from '@/components/json-ld'
import { ScrollReveal } from '@/components/scroll-reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { buildPageMetadata } from '@/lib/metadata'
import { CONTENT_LAST_UPDATED, SITE_DESCRIPTION } from '@/lib/site'
import { graphSchema, webPageSchema } from '@/lib/structured-data'

const title = 'Early-Stage Startup Funding up to ₹25 Lakh | Fatpig Fund'
const socialTitle = 'Early-Stage Startup Funding | Fatpig Fund'
const socialDescription =
  'Get up to ₹25 lakh in early-stage funding plus help with hiring, operations, compliance and legal needs.'

export const metadata: Metadata = buildPageMetadata({
  title,
  description: SITE_DESCRIPTION,
  path: '/',
  socialTitle,
  socialDescription,
})

const homeJsonLd = graphSchema([
  webPageSchema({
    path: '/',
    name: title,
    description: SITE_DESCRIPTION,
    dateModified: CONTENT_LAST_UPDATED,
  }),
])

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <SiteHeader />
      <main id="main-content">
        <div className="hero-band">
          <Hero />
        </div>
        <StatsBand />
        <Overview />
        <SupportSection />
        <PitchGuide />
        <FaqSection />
        <ApplySection />
      </main>
      <SiteFooter />
      <ScrollReveal />
    </>
  )
}
