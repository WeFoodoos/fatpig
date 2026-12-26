import { Fragment } from 'react'
import { CountUp } from '@/components/count-up'
import { stats } from '@/lib/content'

/** Ink band with the published track-record numbers, counted up on first view. */
export function StatsBand() {
  return (
    <div className="band">
      <section className="stats" aria-label="Fatpig Fund in numbers" data-reveal>
        <div className="stats-row">
          {stats.map((stat, index) => (
            <Fragment key={stat.label}>
              {index > 0 && <span className="stats-rule" aria-hidden="true" />}
              <div className="stat">
                <strong>
                  <CountUp value={stat.value} delay={index * 140} />
                </strong>
                <span className="stat-label">{stat.label}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </section>
    </div>
  )
}
