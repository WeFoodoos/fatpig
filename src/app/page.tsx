import type { Metadata } from 'next'
import { ApplySection } from '@/components/home/apply-section'
import { FaqSection } from '@/components/home/faq-section'
import { Hero } from '@/components/home/hero'
import { Overview } from '@/components/home/overview'
import { PitchGuide } from '@/components/home/pitch-guide'
import { StatsBand } from '@/components/home/stats-band'
import { SupportSection } from '@/components/home/support-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { ScrollReveal } from '@/components/scroll-reveal'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Early-Stage Startup Funding up to ₹25 Lakh | Fatpig Fund',
  description:
    'Fatpig Fund backs early-stage startups with up to ₹25 lakh in funding and practical support for hiring, operations, compliance and legal needs.',
  path: '/',
  socialTitle: 'Early-Stage Startup Funding | Fatpig Fund',
  socialDescription:
    'Get up to ₹25 lakh in early-stage funding plus help with hiring, operations, compliance and legal needs.',
})

export default function HomePage() {
  return (
    <>
      <SiteHeader>
        <Hero />
      </SiteHeader>
      <main>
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
