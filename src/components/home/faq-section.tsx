import Image from 'next/image'
import { faqs } from '@/lib/content'
import { FaqAccordion } from './faq-accordion'

export function FaqSection() {
  return (
    <section className="row" id="faq" data-reveal>
      <div className="row-intro">
        <h2>Founder FAQ</h2>
        <div className="section-art faq-art">
          <Image
            src="/images/faq-pig.png"
            alt="Fatpig mascot sitting on a cloud with a magnifying glass and question bubbles"
            width={769}
            height={820}
            sizes="(max-width: 760px) 300px, 315px"
          />
        </div>
      </div>
      <FaqAccordion items={faqs} />
    </section>
  )
}
