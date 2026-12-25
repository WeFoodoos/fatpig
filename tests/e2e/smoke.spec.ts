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
    expect(navNames).toEqual(['Home', 'Founder FAQ'])

    const robots = await request.get('/robots.txt')
    expect(await robots.text()).toContain('Sitemap:')
  })

  test('stat counters settle on the published values', async ({ page }) => {
    await page.goto('/')
    const stats = page.locator('.stats')
    await stats.scrollIntoViewIfNeeded()
    await expect(page.locator('.stats strong')).toContainText(['10+', '300+', '48 Hours'])
  })

  test('same-page hash link smooth-scrolls, updates the hash and moves focus', async ({ page }) => {
    await page.goto('/')
    await page.locator('header').getByRole('link', { name: 'Support' }).click()

    await expect(page).toHaveURL(/#support$/)
    const support = page.locator('#support')
    await expect(support).toBeFocused()
    await expect(support).toHaveAttribute('tabindex', '-1')
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(200)
  })

  test('FAQ accordion toggles', async ({ page }) => {
    await page.goto('/')
    const triggers = page.locator('.faq-trigger')
    const first = triggers.nth(0)
    const second = triggers.nth(1)

    await expect(first).toHaveAttribute('aria-expanded', 'true')
    await expect(second).toHaveAttribute('aria-expanded', 'false')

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

    const graph = await readGraph(page)
    const faq = graph.find((node) => node['@type'] === 'FAQPage')
    const webPage = graph.find((node) => node['@type'] === 'WebPage')
    const breadcrumb = graph.find((node) => node['@type'] === 'BreadcrumbList')

    expect(String(breadcrumb?.['@id'])).toMatch(/\/faq#breadcrumb$/)
    expect(webPage?.breadcrumb).toEqual({ '@id': breadcrumb?.['@id'] })
    expect((faq?.mainEntity as unknown[]).length).toBeGreaterThanOrEqual(10)
  })

  test('topic chip scrolls to its group and focuses it', async ({ page }) => {
    await page.goto('/faq')
    await page.getByRole('link', { name: /^Pitch & support/ }).click()

    await expect(page).toHaveURL(/#pitch$/)
    await expect(page.locator('#pitch')).toBeFocused()
  })
})

test.describe('Runtime health', () => {
  test('home and FAQ load without console errors or CSP violations', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('pageerror', (error) => errors.push(error.message))

    await page.goto('/')
    await page.locator('.stats').scrollIntoViewIfNeeded()
    await page.goto('/faq')
    await page.locator('.faq-trigger').nth(1).click()

    expect(errors).toEqual([])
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

  test('closes the menu after a same-page hash link and lands on the section', async ({ page }) => {
    await page.goto('/')
    const heroTop = () =>
      page.locator('.hero-band').evaluate((el) => Math.round(el.getBoundingClientRect().top))
    const heroTopBefore = await heroTop()

    await page.locator('.menu-toggle').click()
    await expect(page.locator('#mobile-menu')).toBeVisible()
    // The panel overlays the page instead of pushing it down.
    expect(await heroTop()).toBe(heroTopBefore)

    await page.locator('#mobile-menu').getByRole('link', { name: 'Support' }).click()

    await expect(page).toHaveURL(/#support$/)
    await expect(page.locator('#mobile-menu')).toHaveCount(0)
    // Closing the panel must not move the page: the section settles just below the sticky header.
    await page.waitForFunction(
      () => {
        const top = document.getElementById('support')?.getBoundingClientRect().top ?? -999
        return top >= 90 && top <= 160
      },
      undefined,
      { timeout: 5000 },
    )
  })

  test('has no horizontal overflow and footer links stay on screen at 320-390px', async ({
    page,
  }) => {
    for (const width of [320, 360, 390]) {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/')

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
  })
})
