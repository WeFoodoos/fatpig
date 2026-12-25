/**
 * Brand and site-wide constants: name, tagline, contact details and content dates. Safe to import
 * from client components. Absolute URLs (canonical, OG, JSON-LD) live in the server-only
 * `site-url.ts`. Shared marketing copy lives in `content.ts`; per-route SEO data in `routes.ts`.
 */

export const SITE_NAME = 'Fatpig Fund'
export const SITE_DESCRIPTION =
  'Fatpig Fund backs early-stage founders with pre-seed funding of up to ₹25 lakh plus practical support for hiring, operations, compliance and legal needs.'
/** Homepage title, reused as the root layout fallback so the two can never drift apart. */
export const HOME_TITLE = 'Pre-seed Startup Funding up to ₹25 Lakh | Fatpig Fund'

// These dates surface in structured data, sitemap `lastModified`, llms.txt and page copy,
// so bump them whenever visible content or legal text changes (see DESIGN_GUIDE §8).
export const LEGAL_LAST_UPDATED = '2026-12-25'
export const LEGAL_LAST_UPDATED_LABEL = '25 December 2026'
export const CONTENT_LAST_UPDATED = '2026-12-26'
export const CONTENT_LAST_UPDATED_LABEL = '26 December 2026'

export const CONTACT_EMAIL = 'connect.foodoos@gmail.com'
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}`

/**
 * Google Form linked from the "Apply" calls to action. Typed as `string` rather than a literal so
 * the empty-string checks in `APPLY_HREF`, `apply-section.tsx`, `content.ts` and `llms.ts` stay
 * meaningful: set it to '' to point every CTA at the on-page pitch guide instead.
 */
export const APPLICATION_FORM_URL: string = 'https://forms.gle/QwZy4QU1fZTsfV6e9'

export const APPLY_HREF = APPLICATION_FORM_URL || '/#apply'
