import Image from 'next/image'
import { ListChecks, Scale, ShieldCheck, UserPlus, type LucideIcon } from 'lucide-react'
import { supportServices } from '@/lib/content'

const serviceIcons: Record<string, LucideIcon> = {
  Hiring: UserPlus,
  Operations: ListChecks,
  Compliance: ShieldCheck,
  'Legal support': Scale,
}

/** `#support` section: the hands-on help offered after funding, with its mascot. */
export function SupportSection() {
  return (
    <section id="support" data-reveal>
      <div className="support-intro">
        <div className="support-copy">
          <p className="support-kicker">Hands-on support</p>
          <h2>Beyond funding</h2>
          <p className="support-lead">Here’s how we can help as you build your company.</p>
        </div>
        <div className="section-art">
          <Image
            src="/images/support-pig.png"
            alt="Fatpig mascot in overalls holding a checklist and wrench while standing on a cloud"
            width={667}
            height={820}
            sizes="(max-width: 857px) 180px, (min-width: 1429px) 300px, 21vw"
          />
        </div>
      </div>
      <div className="services">
        {supportServices.map((service) => {
          const Icon = serviceIcons[service.title]
          return (
            <div className="service" key={service.title}>
              <div className="service-head">
                <span className="service-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2.25} />
                </span>
                <h3>{service.title}</h3>
              </div>
              <p>{service.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
