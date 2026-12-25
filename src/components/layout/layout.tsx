import type { ReactNode } from 'react'
import { ScrollReveal } from './scroll-reveal'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

type LayoutProps = {
  children: ReactNode
  current?: 'faq'
  mainClassName?: string
}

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
