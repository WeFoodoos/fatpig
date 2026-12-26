import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { SiteLogo } from './logo'
import { CONTACT_HREF, SITE_NAME } from '@/lib/site'

/** Footer band: brand mark, tagline, site links, contact address and a back-to-top link. */
export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer" data-reveal>
      <div className="footer-inner">
        <SiteLogo />
        <p className="footer-tagline">
          Pre-seed funding up to ₹25&nbsp;lakh for early-stage founders, with hands-on support for
          hiring, operations, compliance and legal needs.
        </p>
        <nav className="footer-nav" aria-label="Footer">
          <Link href="/faq">FAQ</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <a href={CONTACT_HREF} data-cta="footer_contact">
            Contact
          </a>
        </nav>
        <div className="footer-bottom">
          <p>
            © {year} {SITE_NAME}. All rights reserved.
          </p>
          <a className="footer-top" href="#top">
            Back to top
            <ArrowUp size={14} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
