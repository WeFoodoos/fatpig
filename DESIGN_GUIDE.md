# Fatpig Fund — Design Guide

The single source of truth for how the Fatpig Fund site looks, sounds and is built. Read this before any redesign, restyle or new page. When this file and a personal preference disagree, this file wins unless the user explicitly overrides it. For setup, scripts, environment variables and architecture, see [`README.md`](README.md).

> Companion command: the skill `fatpig-design-guide` (stored in `v0_memories/user/skills/fatpig-design-guide`) loads these rules automatically whenever a redesign is requested.

---

## 1. The idea in one line

**A plain-speaking pre-seed funding partner with a playful pig as its mascot.** Serious, honest money copy set in heavy tight black type on warm paper — broken up by blush-pink bands and one hand-drawn pig doing founder work on a cloud.

Design principles, in priority order:

1. **Say the true thing simply.** Big type, short sentences, no hype adjectives.
2. **Two colours do the talking.** Ink on cream, with blush pink for moments of warmth. Nothing else.
3. **One character.** The Fatpig mascot is the only illustration; never stock photos, never icon confetti.
4. **Fast and quiet.** Motion exists to guide the eye once (entrance, reveal), never to decorate.
5. **Small-screen first.** Every section has a centred, single-column mobile state that is designed, not squeezed.

---

## 2. Colour system

Exactly **five colours**, plus hairlines. Do not introduce a sixth.

| Role | Hex | Where it is used |
| --- | --- | --- |
| Paper (cream) | `#fffef8` | Page background, text on ink, card surface inside blush, outline-button fill |
| Ink | `#191716` | All headings and body text, `.band` and `.end` backgrounds, primary CTA fill, 2px structural borders |
| Blush (brand pink) | `#ffcee0` | Hero band, footer, stats numbers, kickers, eligibility card, icon circles, step counters, inverted CTA in `.end`, FAQ page CTA card |
| Rose (accent) | `#ff84ae` | Mascot skin and accents only (deeper variants `#d64174`, `#f55d91`). Also the i-dot in the logo wordmark (`.logo-i::before`), the process connector dots (`#d64174`) and hover underline (`#d64174`) |
| White | `#fff` | Header bar surface, hover fill for primary CTAs |

Derived / text tints:

- Muted body copy: `#49433f`
- Muted copy on ink: `#d9d3cd`; footer secondary copy: `#3b3431`
- Hairline rules: `#bbb6af` (FAQ/article lists), `#d9d3cd` (support services), `#19171680` (nav bottom), `#ffffff66` (stat dividers), `#19171633` (footer bottom)

Usage rules:

- **Ink is the default text colour; paper is the default background.** Blush is a surface/emphasis colour, not a text colour — never set pink text on cream.
- Pink backgrounds always carry ink text; ink backgrounds carry paper text with `#d9d3cd` leads.
- Hover states **invert**: ink button → white/cream, outline button → ink fill with paper text, footer pill → ink fill.
- No gradients, no glows, no box-shadows (the only glow is the click-flow indicator), no glass blur. The design is flat ink-on-paper.

---

## 3. Typography

**One family: Arial** (`font: 17px/1.5 Arial, sans-serif` on `body`). There is no webfont load. Weights: 400 and bold (700) only. The brand's character comes from oversized bold headlines with very tight tracking, not from an exotic typeface.

| Token | Size | Tracking / line-height | Used by |
| --- | --- | --- | --- |
| Display XL | `clamp(48px, min(7vw, 12svh), 96px)` desktop, `min(13.5vw, 76px)` mobile | `-0.068em` / `1.02` | Home hero `h1` |
| Page title | `clamp(34px, min(4.9vw, 7.6svh), 58px)` (FAQ), `clamp(38px, 7vw, 80px)` (legal) | `-0.06em` / `1.02`, `text-wrap: balance` | `/faq` `h1`, legal `h1` |
| Section heading | `clamp(40px, 4.4vw, 68px)` (`clamp(34px, 3.7vw, 50px)` in overview; `clamp(40px, 5vw, 72px)` in `.end`) | `-0.065em` / `.98–1` | Every section `h2` |
| Sub-heading | `clamp(20px, 1.8vw, 24px)` | `-0.035em` / `1.2–1.25` | `h3` in steps, services, articles, FAQ questions |
| Kicker | `12px`, bold, uppercase | `+.13em`, pill (`7px 13px`, radius `999px`, blush fill) | Eyebrows: "Eligibility", "Process", "Hands-on support", "Founder FAQ" |
| Lead | `clamp(18px, 1.6vw, 22px)` | `-0.015em` / `1.45–1.55` | Hero paragraph, section intros |
| Body | `17px` desktop, `clamp(15px, calc(0.38vw + 14.2px), 17px)` floor | `1.5–1.6` | Paragraphs, FAQ answers |
| Small | `14–15px` | `1.5` | Footer, legal meta, `.end-legal` |

Rules:

- Headlines are **bold, tight and short** (max ~13–16 characters per line, enforced with `max-width` in `ch`). Use `text-balance`/`text-pretty` on multi-line copy.
- Numerals in the stats band use `font-variant-numeric: tabular-nums` and never wrap.
- Mobile headings get **larger relative to the viewport** (`clamp(32px, 10.5vw, 40px)` for section headings) — never let them shrink below legibility.
- Never use a decorative or serif display face; the "editorial" feeling comes from tracking and scale.

---

## 4. Layout & spacing

- **Shell:** `width: min(88%, 1220px); margin-inline: auto`. FAQ page uses `min(88%, 1100px)`; legal pages `width: 88%; max-width: 760px`. Nothing is full-bleed except the coloured bands (`.hero-band`, `.band`, `.end`, `.site-footer`).
- **Header:** sticky, `z-index: 60`, white surface, 1px ink hairline under the nav line, nav height `clamp(64px, 11svh, 90px)` (mobile `padding: 18px 0`). It **hides on scroll down** (`.is-hidden` → `translateY(-100%)`) and reappears on scroll up or focus. Global `scroll-padding-top: calc(clamp(64px, 11svh, 90px) + 28px)` (`104px` on mobile) clears the header for anchor jumps. `html` keeps `scroll-behavior: auto` so route changes reset scroll instantly; `ScrollManager` handles smooth same-page jumps.
  - **Mobile header (≤580px):** the two text links (`.nav-links`: Our Philosophy, FAQ) are hidden and a 44px pill `.menu-toggle` button (2px ink border, paper fill; three CSS bars `.menu-icon` that morph into an X — no icon library) toggles a `.mobile-menu` panel below the nav line. The panel stays mounted and slides down/up with `grid-template-rows: 0fr → 1fr` (`.32s cubic-bezier(.22,.61,.36,1)`), a fade + `translateY(-10px)` on `.mobile-menu-inner` and staggered pill links; when closed, `visibility` flips only after the slide-up and `inert` keeps its links out of the tab order and accessibility tree. It is an absolutely positioned overlay (white surface, hairline underneath, `6%` side padding so the pills line up with the 88% nav) — it must not add height to the sticky header, or opening it shifts the page and throws off the landing of a `#hash` link picked from it. The panel lists Our Philosophy and FAQ as full-width outline pills (48px tall) followed by a solid ink **Apply** pill (`.mobile-apply`) — below 580px the nav row shows only the logo and the toggle (`nav > .cta` is hidden, and the Apply CTA lives in the panel instead). `aria-expanded`/`aria-controls` are set, Escape closes it and returns focus to the toggle, a press anywhere outside the header (`pointerdown`) closes it, it closes after any link (including same-page `#hash` links, via the `site:navigate` event), and it closes if the viewport grows past 580px. Support and About the fund are homepage sections (`#support`, `#fund`), not header items.
- **Hero:** two-column grid `52% / 48%` on ≥761px, vertically centred, `min-height: min(720px, calc(100svh - 92px))`; art on the right capped at `min(61svh, 476px)` tall. On mobile it stacks and centres (headline → copy → CTA → mascot).
- **Rhythm:** sections breathe hard — `padding: 80px 0` for `.row`, `108px 0 84px` for `.fund` (extra top so it clears the eligibility card above), `84px 0` for `.end`, `104px 0` for `#support`. On mobile these drop to 46–80px. Generous vertical padding is the site's main "luxury" cue; do not compress it.
- **Section patterns:**
  - `.row` — 42% intro (heading, lead, optional art) + 1fr content list.
  - `.fund` (`#fund`) — mascot column (`var(--mascot)`) on the left + text column on the right (kicker pill, `h2`, lead, then three compact hairline-bordered fact boxes side by side, stacking to one column ≤960px); stacks mascot-over-text ≤760px.
  - `.overview` — 0.84fr eligibility card (blush, radius 28px) + 1.16fr numbered process.
  - `#support` — stacked: a compact intro row (kicker, heading, lead on the left, mascot inset from the right rail) over a full-width hairline service strip (all four rules `1px #d9d3cd`).
  - `.faq-group` (FAQ page) — 250px group heading + 1fr accordion, separated by a 2px ink rule.
- **Radius:** only two values — `999px` for pills/buttons/chips, `28px` for cards (24px on mobile). Everything else is square. One deliberate exception: the three small `#fund` fact boxes (`.fund-fact`) use `16px` — the user asked for squarer corners there.
- **Borders:** `2px solid #191716` for CTAs, outline pills and structural rules; `1px` hairlines (`#bbb6af` / `#d9d3cd`) between list items; `3px dotted #d64174` only for the process timeline connector.
- **Grid vs flex:** CSS Grid for the 2D page skeletons above; flexbox for rows of buttons, nav, footer, and inline alignment. Avoid absolute positioning except for the step counter, timeline connector and FAQ plus/minus glyph.
- **Breakpoints in use:** `960px` (support & flip rows collapse), `860px` (overview, FAQ groups), `760px` (mobile: stacked/centred sections, smaller art), `640px` (FAQ page), `580px` (mobile header switches to the `.menu-toggle` + `.mobile-menu` panel), `480px` (footer pills wrap to a second row when needed). Mobile state is centred and stacked; desktop is asymmetric.
- **Touch targets:** minimum `44px` height for every link, button and pill; `touch-action: manipulation` globally.

---

## 5. Component inventory

All styling is hand-written plain CSS in `src/app/globals.css` and applied with flat `className` strings. **There is no Tailwind utility usage and no CSS-in-JS** — do not introduce them. BEM-ish naming with state classes (`.is-open`, `.is-hidden`, `.is-visible`, `.reveal-ready`) is the convention.

| Component | File | Key classes | Notes |
| --- | --- | --- | --- |
| `Layout` | `src/components/layout/layout.tsx` | — | Wraps every page: header + `<main id="main-content">` + footer + scroll reveal. Props: `current`, `mainClassName`. |
| `SiteHeader` | `src/components/layout/site-header.tsx` | `header`, `.navline`, `nav`, `.nav-links`, `.logo`, `.cta`, `.menu-toggle`, `.menu-icon`, `.mobile-menu`, `.mobile-menu-inner`, `.mobile-menu-panel`, `.mobile-apply` | Client component. Logo + page links (Our Philosophy, FAQ, with `aria-current="page"` on the active route) + "Apply" CTA; below 580px the nav row keeps only the logo and a pill menu toggle (`.menu-icon` bars morph to an X) and the links plus a solid "Apply" pill move into `.mobile-menu`, which stays mounted and slides via `.is-open` (`.mobile-menu-inner` clips; `.mobile-menu-panel` holds padding/hairline so the closed row collapses to 0). Closes on Escape, route change and a press outside the header. Hides on scroll down. |
| `SiteFooter` | `src/components/layout/site-footer.tsx` | `.site-footer`, `.footer-inner`, `.footer-tagline`, `.footer-nav`, `.footer-bottom` | Blush band, 2px ink top border, centred stack, pill links, "Back to top". |
| `SiteLogo` | `src/components/layout/logo.tsx` | `.logo`, `.logo-word`, `.logo-i` | Linked brand lockup used in the header and the footer: `LogoMark` plus the "Fatpig Fund" wordmark, whose **i-dot is rose (`#ff84ae`)** — a dotless "ı" with the dot painted by `.logo-i::before` in Arial Bold's own dot geometry. The link carries `aria-label`, the wordmark is `aria-hidden`, so screen readers still hear "Fatpig Fund". |
| `LogoMark` | `src/components/layout/logo-mark.tsx` | `.logo svg`, `.fill-brand` | Inline pig-head SVG, blush fill (`#ff9fbf`). Paired with the wordmark by `SiteLogo`. |
| `ScrollReveal` | `src/components/layout/scroll-reveal.tsx` | `[data-reveal]`, `.reveal-ready`, `.is-visible` | Client component, IntersectionObserver. Adds `data-reveal` reveals to all pages via Layout. |
| `ScrollManager` | `src/components/scroll-manager.tsx` | `[data-scroll-instant]` | Client component mounted once in the root layout. Listens in the **capture** phase so it runs before `next/link`'s click handler, then stops propagation: smooth-scrolls same-page hash links (offset handled by `scroll-padding-top`), scrolls to the top for same-page links without a hash, pushes the new hash to history, moves focus to the target and dispatches the `site:navigate` event (`src/lib/events.ts`) so the header menu can close. Native anchor navigation for route changes stays instant. |
| Primary button | markup `.cta` | `.cta` | Solid ink pill, bold text, 2px ink border, `padding: 19px 31px`, hover → white fill + ink text. Nav variant is smaller. `.end-cta` is the inverted blush version. |
| Outline button | markup `.guide-link` | `.guide-link` | Paper fill, 2px ink pill, bold, lucide arrow icon; hover → ink fill. |
| Kicker chip | markup `.overview-kicker`, `.support-kicker`, `.fund-kicker`, `.faq-page-kicker` | pill, blush fill | Uppercase 12px bold, letter-spacing `.13em`. Inside the blush card it flips to paper fill. |
| Stats band | `src/components/home/stats-band.tsx` | `.band`, `.stats`, `CountUp` | Ink band, 3 equal columns, blush tabular numbers counting up, `#ffffff66` dividers. `CountUp` renders the static value in a `.sr-only` span (the animated span is `aria-hidden`), only animates the digits (the full value is restored at the end, so "48h" never counts "1h"), and uses the same `rootMargin` as `ScrollReveal` with threshold 0 so the count always starts before the reveal fades in. |
| Overview | `src/components/home/overview.tsx` | `.overview`, `.eligibility-card`, `.process` | Eligibility card + numbered steps (44px blush circles, dotted rose connector). |
| Support strip | `src/components/home/support-section.tsx` | `#support`, `.support-intro`, `.support-copy`, `.services`, `.service`, `.service-head`, `.service-icon` | Compact intro row (`.support-intro` grid: copy 1fr + mascot `var(--mascot)`, `align-items: center`) above a full-width 4-column strip (2×2 ≤960px, single column ≤640px) that is closed on all four sides by a `1px #d9d3cd` hairline (the side rules live on `.services`, so the strip reads as a boxed band) with matching cell dividers and 28px cells (20px when single column); 44px blush circle holds a 20px lucide icon (`strokeWidth 2.25`) beside the title, with copy below. |
| About the fund | `src/components/home/about-fund.tsx` | `.fund`, `.fund-art`, `.fund-copy`, `.fund-kicker`, `.fund-lead`, `.fund-facts`, `.fund-fact` | Sector-agnostic fund section placed directly above `#support`: flipchart mascot on the left, text column on the right (kicker pill, `h2`, lead, then three compact hairline boxes (`16px` radius) with one-line facts). |
| FAQ accordion | `src/components/faq/faq-accordion.tsx`, `faq-answer.tsx` | `.faq-item`, `.faq-trigger`, `.faq-icon`, `.faq-panel` | Client component. Native button trigger (`aria-expanded`), CSS plus/minus glyph, `grid-template-rows: 0fr → 1fr` expansion. Every answer starts closed on both the home section and the FAQ page (pass `initialOpenIndex={n}` to open one on first render). |
| Fund/FAQ art blocks | `src/components/home/about-fund.tsx`, `faq-section.tsx`, `apply-section.tsx` | `.section-art`, `.fund-art`, `.faq-art`, `.end-art` | `next/image` mascot PNGs with descriptive alt text. |
| Hero art | `src/components/pig-flight-art.tsx` | `.art` | Inline SVG pig in flight (no raster hero). |
| FAQ page blocks | `src/app/faq/page.tsx` | `.faq-page`, `.faq-hero`, `.faq-topics`, `.faq-group`, `.faq-group-head`, `.faq-group-items`, `.faq-page-cta` | Narrower shell, pill topic jump links with count badges, blush CTA card. On two-column layouts (≥861px) `.faq-group-head` is `position: sticky` (top `calc(clamp(64px, 11svh, 90px) + 28px)`, matching `scroll-padding-top`) inside its `.faq-group` grid, so the topic heading stays beside the questions until the section ends; below 861px the grid stacks and the head scrolls normally. |
| Philosophy page blocks | `src/app/philosophy/page.tsx` | `.philosophy-page`, `.philosophy-hero`, `.philosophy-kicker`, `.philosophy-band`, `.philosophy-statement`, `.philosophy-statement-aside`, `.philosophy-statement-icon`, `.philosophy-principles`, `.philosophy-principles-head`, `.philosophy-list`, `.philosophy-cta` | Paper hero with `.philosophy-kicker` and the compass mascot on the right (`.philosophy-hero-art` uses the shared `--mascot` size, `justify-self: end` on desktop and centred when stacked ≤760px — same as `.faq-hero-art`), full-bleed ink belief band (blush kicker, a full-width paper heading capped at 24ch, then a `.philosophy-statement-aside` caption on a full-width `#ffffff2e` hairline — a `.philosophy-statement-label` row pairs a 36px blush `Eye` circle with an uppercase `#ffcee0` line such as "How we read an application", stacked above the `#d9d3cd` body, which runs wide (max 88ch) under it), paper principles row (`.philosophy-principles` grid `0.6fr / 1.4fr`) whose intro head is `position: sticky` on ≥861px while the hairline `article` list scrolls under a 2px ink rule (each row is a `44px 1fr` grid: a 44px blush circle with a lucide icon — `UserRound`, `MessageSquareText`, `HandCoins`, `FileSignature` — beside the title and description), and a blush CTA card. Both pill rows in `.philosophy-hero-actions` / `.philosophy-cta-actions` share one height and padding (`.cta` and `.guide-link` identical), and stack full width at 761–900px where the copy column is too narrow for two pills. Both outline CTAs point to `/faq` ("Read the FAQ"). Sections keep the default 1220 shell inside a full-width `main`. |
| Legal pages | `src/app/terms/page.tsx`, `src/app/privacy/page.tsx` | `.legal` | 760px column, `h1` + `h2` (29px) + paragraphs, underlined inline links. |
| 404 | `src/app/not-found.tsx` | `.legal` | Reuses the legal column. Has its own metadata (title, description, OG/Twitter) and `robots: noindex, follow`. |
| Interaction flourishes | `src/components/click-flow.tsx` | `.click-flow-bar`, `.click-ripple` | Rose shimmer bar + ripple on click; hidden under reduced motion. |

Icons: **lucide-react only** (`ArrowRight`, `ArrowUpRight`, `ArrowUp`, `Eye`, `UserPlus`, `ListChecks`, `ShieldCheck`, `Scale`), size 17–20px, `strokeWidth 2.25–2.5`, `aria-hidden`. Never emoji, never mixed icon sets.

---

## 6. Illustration & imagery

The Fatpig mascot is the brand's only illustration. One character, one drawing style:

- **Style:** flat vector, thin ink outlines (`#191716`), pink body (`#ff84ae` → `#ff98ba` fills, `#ffcee0` highlights, `#f55d91` snout), cream accents, always standing/flying on a soft blush cloud.
- **Always doing founder work:** hero — flying with a paper plane (`PigFlightArt` SVG); support — overalls, clipboard and wrench; about the fund — pointing at a flipchart with bar chart and lightbulb; FAQ — sitting with magnifying glass and question bubbles; philosophy — aviator goggles and scarf, holding up a compass; apply CTA — aviator goggles and scarf, holding a paper airplane.
- **Formats:** hero is inline SVG; section mascots are transparent PNGs in `public/images/` (`support-pig.png`, `fund-pig.png`, `faq-pig.png`, `cta-pig.png`, `philosophy-pig.png`, `faq-answer-pig.webp`) rendered with `next/image` (`width`/`height` set, `sizes="(max-width: 857px) 180px, (min-width: 1429px) 300px, 21vw"`).
- **One size for all of them:** every mascot art (`.fund-art`, `.section-art`, `.end-art`, `.faq-hero-art`, `.philosophy-hero-art`) is sized only by the `--mascot` token — `clamp(180px, 21vw, 300px)` — set in one block at the end of `globals.css`. So all mascots are the same width at any viewport (180px ≤857px, 21vw in between, 300px ≥1429px) and only their aspect ratio differs. Placement (grid column, `justify-self`, margins) stays per-section; never add another `max-width` to an art block — change `--mascot` instead. The hero scene (`PigFlightArt` SVG) is the one exception: it fills the hero art column.
- **Alt text** describes the character + action + scene, e.g. *"Fatpig mascot in overalls holding a checklist and wrench while standing on a cloud"*. Never "pig illustration".
- **New art:** generate in the same flat pink-and-ink style on a transparent background, portrait-ish (~4:5), ≥700px wide; add it to `public/images/`, register its alt text, and give it the existing `--mascot` sizing (do not introduce a new size). One mascot per section, maximum.
- **Never:** stock photography, 3D renders, gradient blobs, abstract SVG shapes as filler, emoji, or a second mascot style.

Brand marks: `public/logo.png` (512×512), `src/app/icon.png`, `src/app/apple-icon.png`, and the inline `SiteLogo` lockup (`LogoMark` + wordmark, with the rose i-dot) in the header and footer.

---

## 7. Motion & interaction

| Motion | Spec |
| --- | --- |
| Easing | `cubic-bezier(.22,.61,.36,1)` for entrances, `ease`/`ease-out` for colour & opacity, `linear` for the click shimmer |
| Hero entrance | `hero-in` `.7s both` — opacity 0→1, `translateY(20px)`→0 |
| Scroll reveal | `[data-reveal]` `.65s` — opacity 0→1, `translateY(28px)`→0, triggered at 10% visibility via IntersectionObserver |
| Header hide | `.3s` `translateY(-100%)`, threshold 6px delta, disabled under reduced motion |
| FAQ accordion | `.28s ease` on `grid-template-rows` + visibility |
| Mobile menu | `.32s cubic-bezier(.22,.61,.36,1)` slide down/up on `grid-template-rows`, fade + `translateY(±10px)` on `.mobile-menu-inner`, staggered pills, `.28s` bar-to-X `.menu-icon` morph; disabled under reduced motion |
| Hover colour | `.18s` |
| Click feedback | `.click-flow-bar` rose shimmer `.9s` loop while navigating; `.click-ripple` `.62s` scale to 9.5× |

Rules: animate only `transform`, `opacity` and `grid-template-rows`; wrap entrances in `@media (prefers-reduced-motion: no-preference)`; disable transitions, smooth scroll, click effects and hover transforms under `prefers-reduced-motion: reduce`; never autoplay video or looping decorative animation.

---

## 8. Voice & content rules

**Tone:** plain, specific, reassuring. Short declarative sentences. Second person ("you", "your startup"). British/Indian English spellings used on site (`organise`, `programme` avoided, `lakh`). Curly apostrophes (`’`) and em dashes (`—`) in JSX text.

**Fixed facts — never contradict or embellish:**

| Fact | Value |
| --- | --- |
| Funding | **Pre-seed funding** of up to **₹25 lakh (₹25,00,000)** per selected startup; final amount, structure and terms in a signed investment agreement |
| Stage & sector | Early-stage founders building or growing a startup (pre-seed stage); all sectors |
| Support | Hiring, operations, compliance, legal support |
| Stats | 10+ startups funded · 300+ applications received · 48h target first response time — always "we aim to reply within 48 hours", never a guarantee |
| Process | 1. Send your pitch → 2. Review and follow-up → 3. Agree on terms and receive funding |
| Contact | connect.foodoos@gmail.com |
| Application | Google Form when `APPLICATION_FORM_URL` is set; otherwise "Applications are open" with a `Read the FAQ` CTA to `/faq` |

**Never invent:** application deadlines, cheque sizes above ₹25 lakh, sector restrictions, office locations, team names, portfolio companies, interest rates, equity percentages, registered entity names or addresses, or equity/debt/grant structures. **Never promise funding or imply applying guarantees investment** — always "may follow up", "separate signed agreement". The FAQ and `llms.ts` say plainly that terms are not published and are set in the investment agreement.

**CTA labels:** `Apply`, `Apply for funding`, `Open application form`, `Read the FAQ`. No CTA points at the `#fund` section: guide-style CTAs (eligibility card, philosophy and FAQ cards) read `Read the FAQ` and link to `/faq` (on the FAQ page itself the closing card leads with `Apply for funding`). One primary CTA per section; pills, bold, never sentence-case small print.

**Where copy lives:** all shared content (`stats`, `processSteps`, `supportServices`, `fundIntro`, `fundFacts`, `faqTopics`, `faqs`) in `src/lib/content.ts`; constants, dates and CTA targets in `src/lib/site.ts` (URL helpers in server-only `src/lib/site-url.ts`); the public route list (path, name, description, lastModified, sitemap priority/changeFrequency, images, indexable) in `src/lib/routes.ts`. Update `CONTENT_LAST_UPDATED` / `LEGAL_LAST_UPDATED` whenever visible copy changes; `sitemap.xml`, `robots.txt`, `/llms.txt`, `/llms-full.txt` and the WebSite JSON-LD navigation all read from `routes.ts` plus those dates, so never hard-code page lists or facts in JSX.

---

## 9. Accessibility checklist (non-negotiable)

- Skip link to `#main-content`; `Layout` always renders `<main id="main-content">`.
- One `h1` per page; sections labelled with `aria-labelledby` or `aria-label`.
- Visible focus: `outline: 2px solid #191716; outline-offset: 3px` (blush outline on ink surfaces); hash-jump targets (`tabindex="-1"` blocks such as `.faq-group`) ring in `currentColor` with `outline-offset: 12px`.
- All interactive elements ≥44px tall, keyboard reachable, native `<button>`/`<a>` (accordion trigger is a real button with `aria-expanded`/`aria-controls`; the mobile `.menu-toggle` is a real button with `aria-expanded`/`aria-controls`, closes on Escape and returns focus to itself, and closes on a press outside the header).
- Animated stat numbers keep the published value in a `.sr-only` span and hide the counting span with `aria-hidden="true"`, so assistive tech reads "48 Hours" once, never intermediate counts.
- Decorative icons `aria-hidden="true"`; mascot images have descriptive alt text; alt never repeats adjacent copy.
- Contrast: ink `#191716` on paper `#fffef8` ≈ 15.7:1; ink on blush ≈ 12.9:1; muted `#49433f` on paper ≈ 9.4:1; `#d9d3cd` on ink ≈ 12.4:1; blush numbers on ink ≈ 12.9:1. Do not put blush/rose text on paper.
- `prefers-reduced-motion` honoured everywhere; no content hidden behind animation.
- SEO surface is part of the design: `buildPageMetadata` for title/description/OG, JSON-LD via `src/lib/structured-data.ts`, and the central route registry `src/lib/routes.ts` that feeds `sitemap.ts` (with image entries), `robots.ts`, `manifest.ts`, the JSON-LD site navigation and the `llms.txt` routes.

---

## 10. Architecture & folder structure

```
src/
├── app/
│   ├── layout.tsx          Root layout (html/body, metadata, viewport)
│   ├── page.tsx            Home — composes home sections inside <Layout>
│   ├── globals.css         The entire design system (plain CSS, ~660 rules)
│   ├── philosophy/page.tsx Our Philosophy (Layout current="philosophy" mainClassName="philosophy-page")
│   ├── faq/page.tsx        Founder FAQ (Layout current="faq" mainClassName="faq-page")
│   ├── terms/, privacy/    Legal pages (Layout mainClassName="legal")
│   ├── not-found.tsx       404 (Layout mainClassName="legal")
│   ├── icon.png, apple-icon.png, sitemap.ts, robots.ts, manifest.ts
│   └── llms.txt/, llms-full.txt/  Generated reference routes
├── components/
│   ├── layout/             Page chrome — one place, shared by every route
│   │   ├── layout.tsx      <Layout current? mainClassName?> → header, main, footer, reveal
│   │   ├── site-header.tsx
│   │   ├── site-footer.tsx
│   │   ├── logo.tsx        SiteLogo: pig mark + wordmark with the rose i-dot
│   │   ├── logo-mark.tsx
│   │   ├── scroll-reveal.tsx
│   │   └── index.ts        Barrel: import { Layout } from '@/components/layout'
│   ├── home/               Home-only sections (hero, stats-band, overview,
│   │                       support-section, about-fund, faq-section, apply-section)
│   ├── faq/                faq-accordion.tsx, faq-answer.tsx
│   ├── json-ld.tsx         Structured data injector
│   ├── scroll-manager.tsx  Same-page anchor scrolling (mounted in root layout)
│   ├── pig-flight-art.tsx  Hero mascot SVG
│   ├── count-up.tsx        Stat counter
│   └── click-flow.tsx      Click shimmer / ripple
└── lib/                    site.ts (constants), site-url.ts (server-only URLs), content.ts (copy data),
                            routes.ts (public route registry), metadata.ts,
                            structured-data.ts, llms.ts, events.ts (site:navigate)
tests/e2e/                  Playwright smoke tests (home, FAQ, 404, mobile menu, overflow)
public/
├── images/                 Mascot PNGs (transparent)
├── logo.png, og-image.png
eslint.config.mjs, .prettierrc, playwright.config.ts, .github/workflows/ci.yml
```

Rules for new code:

- **Pages never import header/footer directly** — wrap in `<Layout>` and pass `mainClassName`.
- Page chrome changes happen in `src/components/layout/`; section changes in `src/components/home/` or `src/components/faq/`; copy in `src/lib/`.
- New CSS goes in `src/app/globals.css` using the palette above, following the existing flat naming (`block`, `.block-part`, `.is-state`). The file is kept Pretty-printed by Prettier — run `pnpm format` before committing — and never mixes in Tailwind or CSS modules.
- Every page: metadata via `buildPageMetadata`, a `JsonLd` graph, and an entry in `src/lib/routes.ts` — sitemap, robots, JSON-LD navigation and `llms.txt` all update from that one entry. Pages with a breadcrumb pass `breadcrumb: true` to `webPageSchema` so the WebPage references the BreadcrumbList's `@id`; `inSiteNav` controls whether a route appears in the WebSite navigation (Home, Our Philosophy and Founder FAQ do).
- `alternates.types` (the `llms.txt` links) is only emitted for the homepage; other pages are not markdown alternates of the site-wide files.
- Every production non-Vercel build needs `NEXT_PUBLIC_SITE_URL` (or `SITE_URL`); `resolveSiteUrl()` falls back to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_BRANCH_URL` / `VERCEL_URL` on Vercel and throws instead of silently emitting `localhost` canonicals.
- URL helpers (`SITE_URL`, `absoluteUrl`, `OG_IMAGE`, `SITE_LOGO`, `OG_IMAGE_PATH`) live in `src/lib/site-url.ts`, which is **server-only** — it reads server env vars that do not exist in the browser. Client components import only the plain constants from `src/lib/site.ts`; importing `site-url.ts` from a `'use client'` file crashes the production page at module evaluation.

---

## 11. Social & OG image

- Static file `public/og-image.png`, **1200×630**, blush (`#ffcee0`) background, ink headline "Pre-seed funding up to ₹25 lakh.", Fatpig mascot, logo lockup. Referenced from `OG_IMAGE` in `src/lib/site-url.ts` via `OG_IMAGE_PATH` (`/og-image.png?v=2`) — the same constant feeds metadata and the sitemap image list, so bump the version in one place whenever the image changes.
- `src/app/apple-icon.png` is 180×180; `src/app/icon.png` and `public/logo.png` are 512×512.
- Alt text lives in `OG_IMAGE.alt`; keep it a plain statement of the offer.
- Social titles/descriptions are set per page via `socialTitle` / `socialDescription` in `buildPageMetadata` and are shorter than the meta title/description.

---

## 12. Redesign playbook

When asked to redesign, restyle, or build a new page/section:

1. **Confirm the content contract.** Keep every home section unless told otherwise: hero → stats → eligibility + process → about the fund → support → FAQ → apply → footer. Don't drop facts or rewrite claims in section 8.
2. **Decide the colour composition first.** Paper is default; choose where blush and ink bands sit so the page alternates cream / blush / ink. Never more than the five colours.
3. **Sketch the two-column skeleton and its mobile stack** before touching CSS: 42/58 rows, mirrored rows, or centred stacked mobile.
4. **Reuse components and classes** before inventing new ones (`.cta`, `.guide-link`, kickers, `.row`, `.service`, `.faq-item`). If you add a pattern, add it to the component table above.
5. **Keep the mascot.** Reuse existing art; if a new pose is needed, generate it in the same flat pink-and-ink style and give it scene-describing alt text.
6. **Edit `globals.css`**, check the 960 / 860 / 760 / 640 / 480 breakpoints, and verify text never overflows at 320px.
7. **Update metadata, OG alt, `llms.ts` and dates** whenever the headline or any fact changes.
8. **Verify in a browser** at ~390px and ~1440px: keyboard tab order, focus ring, accordion, header hide-on-scroll, reduced-motion mode, contrast.

### Do

- Lead with oversized, bold, tightly tracked headlines on cream or blush.
- Use pill buttons, pill kickers, 2px ink borders, hairlines between list items, 28px cards for emphasis.
- Let sections breathe; keep the heavy vertical padding.
- Use blush for one or two high-emotion moments per page (hero band, stats numbers, footer, eligibility card).
- Write shorter, plainer copy than you think you need.

### Don't

- No sixth colour, no gradients, no shadows, no glass/blur, no purple/violet.
- No serif or decorative display font — Arial bold only.
- No stock photos, no emoji as icons, no third icon set, no abstract SVG blobs.
- No Tailwind utilities or CSS-in-JS in place of `globals.css`.
- No default card-grid layouts, left-border accent stripes, or numbered markers unless it is an actual sequence (the funding process is the only numbered sequence on the site).
- No claims beyond section 8: no promised funding, invented deadlines, offices, portfolio names, or cheque sizes over ₹25 lakh.
- Don't remove the skip link, focus styles, `aria` attributes, `prefers-reduced-motion` guards, or the layout's single `<main id="main-content">`.

---

## 13. Tooling & quality gates

| Command | What it does |
| --- | --- |
| `pnpm dev` / `pnpm build` / `pnpm start` | Next.js dev, production build, production server |
| `pnpm lint` / `pnpm lint:fix` | ESLint (flat config, `eslint-config-next` core-web-vitals + TypeScript) |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm format` / `pnpm format:check` | Prettier (`semi: false`, single quotes, width 100) |
| `pnpm test` | Playwright smoke tests in `tests/e2e/` — spins up `pnpm dev` unless `PW_SERVER=start` (uses the built app via `pnpm start`) |

- **Playwright coverage:** home hero/stats/metadata + WebSite nav list, stat counters settling, eligibility card FAQ link, FAQ accordion, FAQ page JSON-LD (`@id` breadcrumb link, ≥10 FAQs), closing Apply CTA and topic chips, same-page hash link focus/hash/scroll (via a FAQ topic chip), Philosophy page (h1, `aria-current`, canonical, breadcrumb graph, sitemap + `llms-full.txt` entries), 404 metadata + `noindex`, mobile menu (open, Apply pill only in the panel, outside press closes, Escape + focus return, navigate to FAQ / Our Philosophy), no horizontal overflow and footer pills within the viewport at 320/360/390px on home and `/philosophy`.
- **CI:** `.github/workflows/ci.yml` runs `pnpm install --frozen-lockfile` → `format:check` → `lint` → `typecheck` → `build` → Playwright (against `pnpm start`) on every pull request and push to `main`. The CI build sets a placeholder `NEXT_PUBLIC_SITE_URL` (`https://fatpigfund.example`) because the build refuses to fall back to localhost outside Vercel.
- **CSP:** `next.config.mjs` uses the config `phase` (`PHASE_DEVELOPMENT_SERVER`) — not `NODE_ENV` — to decide whether `'unsafe-eval'` is added, so production servers keep the strict policy even when `NODE_ENV` is unset.
- **Analytics:** `@vercel/analytics` (`<Analytics />` in the root layout) is cookieless and same-origin, so it works under the current CSP; the Privacy Policy describes it. It only renders when `VERCEL=1` (set on Vercel deployments) — outside Vercel the `/_vercel/insights/script.js` script is not served (404 in local prod builds, external debug script blocked by CSP in dev), so it stays off there.
- **Google Analytics 4 (optional):** `GoogleAnalytics` (`src/components/google-analytics.tsx`, helpers in `src/lib/analytics.ts`) loads only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is a valid `G-…` ID, the build is production and `VERCEL_ENV` is not `preview`/`development`. It owns `page_view` reporting (GA's own auto page_view is disabled so App Router navigations count once) and delegated click events. Every CTA link carries a `data-cta="<section>_<action>"` attribute — add one to any new CTA so it reports as `cta_click`; FAQ topic chips carry `data-faq-topic`, and the accordion fires `faq_open`. Without an ID nothing loads, the helpers no-op and the CSP keeps its Google-free `script-src`/`connect-src`/`img-src` (the origins are added in `next.config.mjs` only when the ID is present). The Privacy Policy discloses the `_ga` cookies while GA is on.
- **Manual browser check:** before shipping a visual change, confirm 390px and 1440px layouts, mobile menu, focus rings, reduced-motion, and CSP console (no violations).
