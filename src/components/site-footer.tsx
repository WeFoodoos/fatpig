import Link from 'next/link'
import { LogoMark } from '@/components/logo-mark'
import { SITE_NAME } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer data-reveal>
      <Link className="logo" href="/">
        <LogoMark />
        {SITE_NAME}
      </Link>
      <Link href="/#faq">FAQ</Link>
      <Link href="/terms">Terms</Link>
      <Link href="/privacy">Privacy Policy</Link>
      <Link href="/privacy#contact">Contact</Link>
    </footer>
  )
}
