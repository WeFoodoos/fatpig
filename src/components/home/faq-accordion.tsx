'use client'

import { useState } from 'react'

type Faq = {
  question: string
  answer: string
}

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="faq-accordion">
      {items.map((faq, index) => {
        const isOpen = openIndex === index
        const triggerId = `faq-trigger-${index}`
        const panelId = `faq-panel-${index}`

        return (
          <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={faq.question}>
            <h3 className="faq-question">
              <button
                type="button"
                className="faq-trigger"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon" aria-hidden="true" />
              </button>
            </h3>
            <div
              className="faq-panel"
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              inert={!isOpen}
            >
              <div className="faq-panel-inner">
                <p>{faq.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
