import Image from 'next/image'
import { fundFacts, fundIntro } from '@/lib/content'

/** `#fund` section: what Fatpig Fund backs — every sector, pre-seed cheques, early-stage founders. */
export function AboutFund() {
  return (
    <section className="fund" id="fund" data-reveal>
      <div className="fund-art">
        <Image
          src="/images/fund-pig.png"
          alt="Fatpig mascot pointing at a flipchart with a lightbulb and bar chart while standing on a cloud"
          width={773}
          height={760}
          sizes="(max-width: 857px) 180px, (min-width: 1429px) 300px, 21vw"
        />
      </div>
      <div className="fund-copy">
        <p className="fund-kicker">{fundIntro.kicker}</p>
        <h2>{fundIntro.title}</h2>
        <p className="fund-lead">{fundIntro.lead}</p>
        <ul className="fund-facts">
          {fundFacts.map((fact) => (
            <li className="fund-fact" key={fact.title}>
              <h3>{fact.title}</h3>
              <p>{fact.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
