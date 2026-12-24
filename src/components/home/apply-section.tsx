import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { pitchTips } from '@/lib/content'
import { APPLICATION_FORM_URL } from '@/lib/site'

export function ApplySection() {
  const hasForm = Boolean(APPLICATION_FORM_URL)

  return (
    <div className="end" id="apply">
      <section aria-labelledby="apply-title">
        <div className="end-copy">
          <p className="end-kicker">{hasForm ? 'Applications open' : 'Applications opening soon'}</p>
          <h2 id="apply-title">
            {hasForm ? 'Ready to apply for funding?' : 'Get your pitch ready for funding'}
          </h2>
          <p className="end-lead">
            {hasForm
              ? 'Tell us about your team, your customer and what you’re raising. Applications are collected on Google Forms.'
              : 'Applications will open on Google Forms soon. Use the pitch guide to explain who needs your product, what you’ve learned and what funding would unlock.'}
          </p>
          {hasForm ? (
            <a className="cta end-cta" href={APPLICATION_FORM_URL}>
              Open Google Form
              <ArrowUpRight size={18} strokeWidth={2.5} aria-hidden="true" />
            </a>
          ) : (
            <Link className="cta end-cta" href="#pitch">
              Prepare your pitch
              <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          )}
          <p className="end-legal">
            Read our <Link href="/terms">Terms</Link> and <Link href="/privacy">Privacy Policy</Link>{' '}
            before applying.
          </p>
        </div>
        <div className="end-guide">
          <p className="end-guide-title">Your pitch, in three parts</p>
          <ul>
            {pitchTips.map((tip) => (
              <li key={tip.title}>
                <Link href="#pitch">
                  {tip.title}
                  <ArrowRight size={18} strokeWidth={2.25} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
