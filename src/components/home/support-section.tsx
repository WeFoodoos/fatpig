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
      <div>
        <h2>Beyond funding</h2>
        <p>Here’s how we can help as you build your company.</p>
      </div>
      <div className="services">
        {supportServices.map((service) => {
          const Icon = serviceIcons[service.title]
          return (
            <div className="service" key={service.title}>
              <span className="service-icon" aria-hidden="true">
                <Icon size={18} strokeWidth={2.25} />
              </span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
