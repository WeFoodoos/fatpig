import Link from 'next/link'
import { APPLICATION_FORM_URL } from '@/lib/site'

export function ApplySection() {
  return (
    <div className="end" id="apply">
      <section>
        <div>
          <h2>Apply for funding</h2>
          {APPLICATION_FORM_URL ? (
            <p>Complete your application on Google Forms.</p>
          ) : (
            <p>
              The Google Forms application link is coming soon. You can prepare your pitch now using
              the guide above.
            </p>
          )}
          <p>
            Read our <Link href="/terms">Terms</Link> and <Link href="/privacy">Privacy Policy</Link>{' '}
            before applying.
          </p>
        </div>
        {APPLICATION_FORM_URL ? (
          <a className="cta" href={APPLICATION_FORM_URL}>
            Open Google Form
          </a>
        ) : (
          <Link className="cta" href="#pitch">
            Prepare your pitch
          </Link>
        )}
      </section>
    </div>
  )
}
