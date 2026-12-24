import { ListChecks, Scale, ShieldCheck, UserPlus, type LucideIcon } from 'lucide-react'
import { supportServices } from '@/lib/content'

const serviceIcons: Record<string, LucideIcon> = {
  Hiring: UserPlus,
  Operations: ListChecks,
  Compliance: ShieldCheck,
  'Legal support': Scale,
}

export function SupportSection() {
  return (
    <section id="support" className="row">
      <div className="support-intro">
        <p className="support-kicker">Hands-on support</p>
        <h2>Beyond funding</h2>
        <p className="support-lead">Here’s how we can help as you build your company.</p>
      </div>
      <div className="services">
        {supportServices.map((service) => {
          const Icon = serviceIcons[service.title]
          return (
            <div className="service" key={service.title}>
              <span className="service-icon" aria-hidden="true">
                <Icon size={20} strokeWidth={2.25} />
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
