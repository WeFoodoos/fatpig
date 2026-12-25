import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { LogoMark } from './logo-mark'
import { CONTACT_HREF, SITE_NAME } from '@/lib/site'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer" data-reveal>
      <div className="footer-inner">
        <Link className="logo" href="/">
          <LogoMark />
          {SITE_NAME}
        </Link>
        <p className="footer-tagline">
          Pre-seed funding up to ₹25&nbsp;lakh for early-stage founders, with hands-on support for
          hiring, operations, compliance and legal needs.
        </p>
        <nav className="footer-nav" aria-label="Footer">
          <Link href="/faq">FAQ</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <a href={CONTACT_HREF}>Contact</a>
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
