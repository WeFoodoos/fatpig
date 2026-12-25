import { PigFlightArt } from '@/components/pig-flight-art'
import { APPLY_HREF } from '@/lib/site'

export function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>
          Pre-seed funding
          <br />
          up to ₹25 lakh.
        </h1>
        <p>
          Fatpig Fund backs early-stage founders with capital and practical help with hiring,
          operations, legal work and compliance.
        </p>
        <a className="cta" href={APPLY_HREF} target="_blank" rel="noopener noreferrer">
          Apply for funding
        </a>
      </div>
      <PigFlightArt />
    </section>
  )
}
