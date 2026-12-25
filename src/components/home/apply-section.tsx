import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { APPLICATION_FORM_URL } from '@/lib/site'

/**
 * Closing CTA band. Links to the application form when `APPLICATION_FORM_URL` is set, and falls
 * back to the on-page pitch guide when it is empty.
 */
export function ApplySection() {
  const hasForm = Boolean(APPLICATION_FORM_URL)

  return (
    <div className="end" id="apply">
      <section aria-labelledby="apply-title" data-reveal>
        <div className="end-copy">
          <h2 id="apply-title">Ready to pitch for funding?</h2>
          <p className="end-lead">
            {hasForm
              ? 'Tell us about your team, your customer and what you’re raising. Share who needs your product, what you’ve learned and what funding would unlock.'
              : 'Applications are open. Use the pitch guide to shape who needs your product, what you’ve learned and what funding would unlock.'}
          </p>
          {hasForm ? (
            <a
              className="cta end-cta"
              href={APPLICATION_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open application form
              <ArrowUpRight size={18} strokeWidth={2.5} aria-hidden="true" />
            </a>
          ) : (
            <Link className="cta end-cta" href="#pitch">
              Pitch Now
              <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          )}
          <p className="end-legal">
            Read our <Link href="/terms">Terms</Link> and{' '}
            <Link href="/privacy">Privacy Policy</Link> before applying. We only use your details to
            review your pitch and follow up.
          </p>
        </div>
        <div className="end-art">
          <Image
            src="/images/cta-pig.png"
            alt="A pink pig in aviator goggles and a scarf holding a paper airplane while standing on a cloud"
            width={869}
            height={801}
            sizes="(max-width: 760px) 88vw, 420px"
          />
        </div>
      </section>
    </div>
  )
}
