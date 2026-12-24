import Link from 'next/link'
import { SITE_NAME } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer>
      <Link className="logo" href="/">
        {SITE_NAME}
      </Link>
      <Link href="/#faq">FAQ</Link>
      <Link href="/terms">Terms</Link>
      <Link href="/privacy">Privacy Policy</Link>
      <Link href="/privacy#contact">Contact</Link>
    </footer>
  )
}
