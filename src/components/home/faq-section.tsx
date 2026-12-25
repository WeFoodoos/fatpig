import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FaqAccordion } from '@/components/faq/faq-accordion'
import { faqs } from '@/lib/content'

// The homepage previews the first few questions; the full set lives on /faq.
const homeFaqs = faqs.slice(0, 4)

/** Homepage FAQ preview linking through to the full founder FAQ page. */
export function FaqSection() {
  return (
    <section className="row" id="faq" aria-labelledby="faq-title" data-reveal>
      <div className="row-intro">
        <h2 id="faq-title">Founder FAQ</h2>
        <p className="faq-intro">
          Quick answers on pre-seed funding: how much you can raise, who can apply, what to pitch
          and what happens after you apply.
        </p>
        <div className="section-art faq-art">
          <Image
            src="/images/faq-pig.png"
            alt="Fatpig mascot sitting on a cloud with a magnifying glass and question bubbles"
            width={769}
            height={820}
            sizes="(max-width: 760px) 46vw, 315px"
          />
        </div>
      </div>
      <div className="faq-col">
        <FaqAccordion items={homeFaqs} />
        <Link className="faq-more" href="/faq">
          Read all founder FAQs
          <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
