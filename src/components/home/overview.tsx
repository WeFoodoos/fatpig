import Link from 'next/link'
import { processSteps } from '@/lib/content'

export function Overview() {
  return (
    <div className="overview">
      <section id="eligibility">
        <h2>Who can apply?</h2>
        <p>
          Early-stage founders seeking funding to build or grow a startup. Tell us who needs your
          product, what you’ve learned so far and what funding would help you achieve next.
        </p>
        <Link href="#pitch">See the pitch guide</Link>
      </section>
      <section id="process">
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
