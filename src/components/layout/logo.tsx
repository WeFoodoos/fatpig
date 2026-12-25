import Link from 'next/link'
import { LogoMark } from './logo-mark'
import { SITE_NAME } from '@/lib/site'

// The wordmark's "i" is rebuilt as a dotless "ı" plus a painted dot, so the dot can take the
// brand pink without changing the Arial shape of the stem.
const I_INDEX = SITE_NAME.indexOf('i')

/**
 * Linked brand lockup used in the header and the footer: pig mark plus the "Fatpig Fund"
 * wordmark, whose i-dot is painted in the rose accent (`.logo-i::before` in `globals.css`).
 *
 * The wordmark is hidden from assistive technology because the dotless "ı" and the painted
 * dot are two elements rather than one glyph; the link carries the plain name instead.
 */
export function SiteLogo() {
  return (
    <Link className="logo" href="/" aria-label={SITE_NAME}>
      <LogoMark />
      <span className="logo-word" aria-hidden="true">
        {I_INDEX > 0 ? (
          <>
            {SITE_NAME.slice(0, I_INDEX)}
            <span className="logo-i">ı</span>
            {SITE_NAME.slice(I_INDEX + 1)}
          </>
        ) : (
          SITE_NAME
        )}
      </span>
    </Link>
  )
}
