import { faqs } from '@/lib/content'

export function FaqSection() {
  return (
    <section className="row" id="faq">
      <h2>Founder FAQ</h2>
      <div>
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
