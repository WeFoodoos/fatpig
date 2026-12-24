import Image from 'next/image'
import { faqs } from '@/lib/content'
import { FaqAccordion } from './faq-accordion'

export function FaqSection() {
  return (
    <section className="row" id="faq" aria-labelledby="faq-title" data-reveal>
      <div className="row-intro">
        <h2 id="faq-title">Founder FAQ</h2>
        <p className="faq-intro">
          Quick answers on early-stage startup funding: how much you can raise, who can apply,
          what to pitch and what happens after you apply.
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
      <FaqAccordion items={faqs} />
    </section>
  )
}
