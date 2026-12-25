import { CountUp } from '@/components/count-up'
import { stats } from '@/lib/content'

/** Ink band with the published track-record numbers, counted up on first view. */
export function StatsBand() {
  return (
    <div className="band">
      <section className="stats" aria-label="Fatpig Fund in numbers" data-reveal>
        {stats.map((stat, index) => (
          <div key={stat.label}>
            <strong>
              <CountUp value={stat.value} delay={index * 140} />
            </strong>
            {stat.label}
          </div>
        ))}
      </section>
    </div>
  )
}
