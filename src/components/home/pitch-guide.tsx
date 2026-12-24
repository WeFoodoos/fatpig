import { pitchTips } from '@/lib/content'

export function PitchGuide() {
  return (
    <section className="row" id="pitch">
      <h2>
        What to share
        <br />
        in your pitch
      </h2>
      <div>
        {pitchTips.map((tip) => (
          <article key={tip.title}>
            <h3>{tip.title}</h3>
            <p>{tip.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
