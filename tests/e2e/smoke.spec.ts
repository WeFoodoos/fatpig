import { expect, test, type Page } from '@playwright/test'

type JsonLdNode = Record<string, unknown> & { '@type': string }

/** Parses every JSON-LD block on the page into one flat list of schema nodes. */
async function readGraph(page: Page): Promise<JsonLdNode[]> {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents()
  return blocks.flatMap((block) => JSON.parse(block)['@graph'] ?? [])
}

test.describe('Home', () => {
  test('renders the hero, stats and homepage metadata', async ({ page, request }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { level: 1 })).toContainText('Pre-seed funding')
    await expect(page.locator('.stats strong')).toHaveCount(3)
    // The wordmark is decorative markup (dotless "ı" + painted dot), so the name comes from aria-label.
    await expect(page.locator('header').getByRole('link', { name: 'Fatpig Fund' })).toBeVisible()
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https?:\/\/.+/)
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      'content',
      'Pre-seed Startup Funding | Fatpig Fund',
    )
    await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveCount(2)

    const graph = await readGraph(page)
    const website = graph.find((node) => node['@type'] === 'WebSite')
    const navNames = (website?.siteNavigationElement as { name: string }[]).map((item) => item.name)
    expect(navNames).toEqual(['Home', 'Our Philosophy', 'Founder FAQ'])

    const robots = await request.get('/robots.txt')
    expect(await robots.text()).toContain('Sitemap:')
  })

  test('stat counters settle on the published values', async ({ page }) => {
    await page.goto('/')
    const stats = page.locator('.stats')
    await stats.scrollIntoViewIfNeeded()
    await expect(page.locator('.stats strong')).toContainText(['10+', '300+', '48h'])
  })

  test('eligibility card links through to the FAQ page', async ({ page }) => {
    await page.goto('/')
    await page.locator('#eligibility').getByRole('link', { name: 'Read the FAQ' }).click()

    await expect(page).toHaveURL(/\/faq$/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Startup funding questions')
  })

  test('FAQ accordion toggles', async ({ page }) => {
    await page.goto('/')
    const triggers = page.locator('.faq-trigger')
    const first = triggers.nth(0)
    const second = triggers.nth(1)

    await expect(first).toHaveAttribute('aria-expanded', 'false')
    await expect(second).toHaveAttribute('aria-expanded', 'false')

    await first.click()
    await expect(first).toHaveAttribute('aria-expanded', 'true')

    await second.click()
    await expect(second).toHaveAttribute('aria-expanded', 'true')
    await expect(first).toHaveAttribute('aria-expanded', 'false')

    await second.click()
    await expect(second).toHaveAttribute('aria-expanded', 'false')
  })
})

test.describe('FAQ page', () => {
  test('shows the funding FAQs and links its structured data', async ({ page }) => {
    await page.goto('/faq')

    await expect(page.getByRole('heading', { level: 1 })).toContainText('Startup funding questions')
    await expect(page.getByText('Is the funding equity, debt or a grant?')).toBeVisible()
    await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveCount(0)

    await expect(page.locator('.faq-page .faq-hero-meta')).toHaveCount(0)
    await expect(page.locator('.faq-trigger[aria-expanded="true"]')).toHaveCount(0)
    await page.locator('.faq-trigger').first().click()
    await expect(page.locator('.faq-trigger').first()).toHaveAttribute('aria-expanded', 'true')

    const graph = await readGraph(page)
    const faq = graph.find((node) => node['@type'] === 'FAQPage')
    const webPage = graph.find((node) => node['@type'] === 'WebPage')
    const breadcrumb = graph.find((node) => node['@type'] === 'BreadcrumbList')

    expect(String(breadcrumb?.['@id'])).toMatch(/\/faq#breadcrumb$/)
    expect(webPage?.breadcrumb).toEqual({ '@id': breadcrumb?.['@id'] })
    expect((faq?.mainEntity as unknown[]).length).toBeGreaterThanOrEqual(10)

    await expect(
      page.locator('.faq-page-cta').getByRole('link', { name: 'Apply for funding' }),
    ).toBeVisible()
  })

  test('topic chip hash link smooth-scrolls, updates the hash and moves focus', async ({
    page,
  }) => {
    await page.goto('/faq')
    await page.getByRole('link', { name: /^Pitch & support/ }).click()

    await expect(page).toHaveURL(/#pitch$/)
    const target = page.locator('#pitch')
    await expect(target).toBeFocused()
    await expect(target).toHaveAttribute('tabindex', '-1')
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(50)
  })

  test('keeps the group heading sticky beside its questions until the section ends', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1024, height: 720 })
    await page.goto('/faq')

    const head = page.locator('#funding .faq-group-head')

    // Deep inside the funding group the heading is pinned below the sticky header.
    await page.locator('#funding .faq-trigger').nth(6).scrollIntoViewIfNeeded()
    const stuckTop = await head.evaluate((el) => el.getBoundingClientRect().top)
    expect(stuckTop).toBeGreaterThan(60)
    expect(stuckTop).toBeLessThan(180)

    // Once the last question has scrolled past, the heading leaves with its section.
    await page.locator('.faq-page-cta').scrollIntoViewIfNeeded()
    await expect.poll(() => head.evaluate((el) => el.getBoundingClientRect().top)).toBeLessThan(0)

    await page.setViewportSize({ width: 390, height: 780 })
    expect(await head.evaluate((el) => getComputedStyle(el).position)).toBe('static')
  })
})

test.describe('Our Philosophy page', () => {
  test('renders the philosophy and links its metadata, graph and sitemap entry', async ({
    page,
    request,
  }) => {
    await page.goto('/philosophy')

    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Early money, honest answers',
    )
    await expect(
      page.locator('header').getByRole('link', { name: 'Our Philosophy' }),
    ).toHaveAttribute('aria-current', 'page')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/philosophy$/)
    await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveCount(0)
    await expect(page.locator('.philosophy-list article')).toHaveCount(4)
    await expect(
      page.locator('.philosophy-hero-actions').getByRole('link', { name: 'Read the FAQ' }),
    ).toHaveAttribute('href', '/faq')

    const graph = await readGraph(page)
    const webPage = graph.find((node) => node['@type'] === 'WebPage')
    const breadcrumb = graph.find((node) => node['@type'] === 'BreadcrumbList')

    expect(String(breadcrumb?.['@id'])).toMatch(/\/philosophy#breadcrumb$/)
    expect(webPage?.breadcrumb).toEqual({ '@id': breadcrumb?.['@id'] })

    const sitemap = await request.get('/sitemap.xml')
    expect(await sitemap.text()).toContain('/philosophy')
    const llmsFull = await request.get('/llms-full.txt')
    expect(await llmsFull.text()).toContain('## Our philosophy')
  })
})

test.describe('Runtime health', () => {
  test('home, FAQ and philosophy load without console errors or CSP violations', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('pageerror', (error) => errors.push(error.message))

    await page.goto('/')
    await page.locator('.stats').scrollIntoViewIfNeeded()
    await page.goto('/faq')
    await page.locator('.faq-trigger').nth(1).click()
    await page.goto('/philosophy')
    await page.locator('.philosophy-list').scrollIntoViewIfNeeded()

    expect(errors).toEqual([])
  })
})

test.describe('Analytics', () => {
  test('stays off and keeps the CSP tight without a measurement ID', async ({ page, request }) => {
    test.skip(
      Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
      'Google Analytics is configured in this build',
    )

    const googleRequests: string[] = []
    page.on('request', (req) => {
      if (/googletagmanager|google-analytics/.test(req.url())) googleRequests.push(req.url())
    })

    await page.goto('/')
    await page.locator('.faq-trigger').first().click()

    // A CTA click with analytics disabled must not throw or queue anything.
    await page.evaluate(() => {
      const cta = document.querySelector<HTMLAnchorElement>('a[data-cta]')
      if (!cta) throw new Error('expected a tracked CTA on the home page')
      cta.removeAttribute('target')
      cta.setAttribute('href', '#')
      cta.click()
    })

    await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0)
    const globals = await page.evaluate(() => ({
      dataLayer: 'dataLayer' in window,
      gtag: 'gtag' in window,
    }))
    expect(globals).toEqual({ dataLayer: false, gtag: false })
    expect(googleRequests).toEqual([])

    const csp = (await request.get('/')).headers()['content-security-policy']
    expect(csp).not.toContain('googletagmanager')
    expect(csp).not.toContain('google-analytics')
  })
})

test.describe('404', () => {
  test('has its own metadata and is not indexed', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist')

    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page unavailable')
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).not.toHaveCount(0)
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      'content',
      'Page not found | Fatpig Fund',
    )
  })
})

test.describe('Mobile layout', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('menu opens, closes on Escape and reaches the FAQ page', async ({ page }) => {
    await page.goto('/')

    await expect(page.locator('.nav-links')).toBeHidden()
    const toggle = page.locator('.menu-toggle')
    await expect(toggle).toHaveAttribute('aria-label', 'Open menu')

    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await expect(page.locator('#mobile-menu')).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(toggle).toBeFocused()

    await toggle.click()
    await page.locator('#mobile-menu').getByRole('link', { name: 'FAQ' }).click()
    await expect(page).toHaveURL(/\/faq$/)
    await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false')
  })

  test('keeps Apply inside the menu and closes the menu on an outside press', async ({ page }) => {
    await page.goto('/')

    await expect(page.locator('header nav > .cta')).toBeHidden()
    await page.locator('.menu-toggle').click()

    const apply = page.locator('#mobile-menu').getByRole('link', { name: 'Apply' })
    await expect(apply).toBeVisible()
    await expect(apply).toHaveAttribute('href', /^https:\/\/forms\.gle\//)

    // A press on the page showing below the open panel dismisses it.
    await page.mouse.click(20, 700)
    await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false')
    await expect(page.locator('#mobile-menu')).not.toBeVisible()
  })

  test('closes the menu after choosing Our Philosophy and opens the page', async ({ page }) => {
    await page.goto('/')
    const heroTop = () =>
      page.locator('.hero-band').evaluate((el) => Math.round(el.getBoundingClientRect().top))
    const heroTopBefore = await heroTop()

    await page.locator('.menu-toggle').click()
    await expect(page.locator('#mobile-menu')).toBeVisible()
    // The panel overlays the page instead of pushing it down.
    expect(await heroTop()).toBe(heroTopBefore)

    await page.locator('#mobile-menu').getByRole('link', { name: 'Our Philosophy' }).click()

    await expect(page).toHaveURL(/\/philosophy$/)
    await expect(page.locator('#mobile-menu')).not.toBeVisible()
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Early money')
  })

  test('has no horizontal overflow and footer links stay on screen at 320-390px', async ({
    page,
  }) => {
    for (const width of [320, 360, 390]) {
      await page.setViewportSize({ width, height: 800 })

      for (const path of ['/', '/philosophy']) {
        await page.goto(path)

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        )
        expect(overflow).toBeLessThanOrEqual(0)

        const boxes = await page.locator('.footer-nav a').evaluateAll((links) =>
          links.map((link) => {
            const rect = link.getBoundingClientRect()
            return { left: rect.left, right: rect.right }
          }),
        )
        expect(boxes.length).toBeGreaterThan(0)
        for (const box of boxes) {
          expect(box.left).toBeGreaterThanOrEqual(0)
          expect(box.right).toBeLessThanOrEqual(width)
        }
      }
    }
  })
})
