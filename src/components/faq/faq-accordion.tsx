'use client'

import { useId, useState } from 'react'
import { trackEvent } from '@/lib/analytics'
import { FaqAnswer } from './faq-answer'

type Faq = {
  question: string
  answer: string
}

/** Single-open accordion for FAQ answers; every item starts closed unless told otherwise. */
export function FaqAccordion({
  items,
  initialOpenIndex = null,
}: {
  items: Faq[]
  /** Index of the answer expanded on first render; `null` starts with every answer closed. */
  initialOpenIndex?: number | null
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(initialOpenIndex)
  const baseId = useId()

  return (
    <div className="faq-accordion">
      {items.map((faq, index) => {
        const isOpen = openIndex === index
        const triggerId = `${baseId}-faq-trigger-${index}`
        const panelId = `${baseId}-faq-panel-${index}`

        return (
          <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={faq.question}>
            <h3 className="faq-question">
              <button
                type="button"
                className="faq-trigger"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => {
                  setOpenIndex(isOpen ? null : index)
                  if (!isOpen) trackEvent('faq_open', { question: faq.question })
                }}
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
                <FaqAnswer text={faq.answer} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
