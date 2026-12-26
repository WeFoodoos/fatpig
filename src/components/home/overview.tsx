import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { processSteps } from '@/lib/content'

/** Eligibility card plus the numbered funding process, both rendered from `content.ts`. */
export function Overview() {
  return (
    <div className="overview">
      <section id="eligibility" className="eligibility-card" data-reveal>
        <div>
          <p className="overview-kicker">Eligibility</p>
          <h2>Who can apply?</h2>
          <p>
            Early-stage founders seeking funding to build or grow a startup. Tell us who needs your
            product, what you’ve learned so far and what funding would help you achieve next.
          </p>
        </div>
        <Link className="guide-link" href="/faq" data-cta="eligibility_faq">
          Read the FAQ
          <ArrowRight size={17} strokeWidth={2.5} aria-hidden="true" />
        </Link>
      </section>
      <section id="process" className="process" data-reveal>
        <p className="overview-kicker">Process</p>
        <h2>How it works</h2>
        <ol>
          {processSteps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
