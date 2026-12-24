import { supportServices } from '@/lib/content'

export function SupportSection() {
  return (
    <section id="support" className="row">
      <div>
        <h2>Beyond funding</h2>
        <p>Here’s how we can help as you build your company.</p>
      </div>
      <div className="services">
        {supportServices.map((service) => (
          <div key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
