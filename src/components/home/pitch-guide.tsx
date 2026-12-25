import Image from 'next/image'
import { pitchTips } from '@/lib/content'

/** `#pitch` section: what founders should cover when they send a pitch. */
export function PitchGuide() {
  return (
    <section className="row row-flip" id="pitch" data-reveal>
      <div className="row-intro">
        <h2>
          What to share
          <br />
          in your pitch
        </h2>
        <div className="section-art pitch-art">
          <Image
            src="/images/pitch-pig.png"
            alt="Fatpig mascot pointing at a flipchart with a bar chart and lightbulb while standing on a cloud"
            width={773}
            height={760}
            sizes="(max-width: 760px) 46vw, 340px"
          />
        </div>
      </div>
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
