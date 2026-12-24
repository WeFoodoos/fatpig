import { stats } from '@/lib/content'

export function StatsBand() {
  return (
    <div className="band">
      <section className="stats" aria-label="Fatpig Fund in numbers" data-reveal>
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            {stat.label}
          </div>
        ))}
      </section>
    </div>
  )
}
