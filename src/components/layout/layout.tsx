import type { ReactNode } from 'react'
import { ScrollReveal } from './scroll-reveal'
import { SiteFooter } from './site-footer'
import { SiteHeader, type HeaderSection } from './site-header'

type LayoutProps = {
  children: ReactNode
  /** Marks the active page in the header navigation. */
  current?: HeaderSection
  /** Class on `<main>`, e.g. `legal` or `faq-page` for the narrower page columns. */
  mainClassName?: string
}

/**
 * Page chrome shared by every route: header, `<main id="main-content">`, footer and the
 * scroll-reveal observer. Pages render this wrapper instead of using header/footer directly.
 */
export function Layout({ children, current, mainClassName }: LayoutProps) {
  return (
    <>
      <SiteHeader current={current} />
      <main id="main-content" className={mainClassName}>
        {children}
      </main>
      <SiteFooter />
      <ScrollReveal />
    </>
  )
}
