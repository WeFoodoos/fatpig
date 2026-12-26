/**
 * Builders for the machine-readable site reference at `/llms.txt` and `/llms-full.txt`.
 * Both documents are generated from the same data as the pages (`content.ts`, `routes.ts`),
 * so facts cannot drift between the HTML site and the files crawlers read.
 */

import {
  faqs,
  fundFacts,
  fundIntro,
  philosophyBelief,
  philosophyPrinciples,
  processSteps,
  stats,
  supportServices,
} from './content'
import { indexableRoutes } from './routes'
import {
  APPLICATION_FORM_URL,
  CONTACT_EMAIL,
  CONTENT_LAST_UPDATED_LABEL,
  SITE_DESCRIPTION,
  SITE_NAME,
} from './site'
import { absoluteUrl } from './site-url'

const RESPONSE_TIME_LABEL = 'Target first response'

/**
 * Plain-text response for the generated llms routes. Both files are static, so the browser may
 * revalidate immediately while the CDN caches them for a day.
 */
export function llmsResponse(body: string) {
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
    },
  })
}

function applicationStatus() {
  if (APPLICATION_FORM_URL) {
    return `Applications are accepted through Google Forms: ${APPLICATION_FORM_URL}`
  }

  return 'Applications are open. Founders can read about the fund and its sectors on the homepage before applying.'
}

function faqBlock() {
  return faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join('\n\n')
}

function pageList() {
  return indexableRoutes
    .map((route) => `- [${route.name}](${absoluteUrl(route.path)}): ${route.description}`)
    .join('\n')
}

function pageIndex() {
  return indexableRoutes
    .map((route) => `- ${route.name}: ${absoluteUrl(route.path)} (updated ${route.lastModified})`)
    .join('\n')
}

/** Compact summary served at `/llms.txt`: key facts, page list and assistant guard rails. */
export function buildLlmsTxt() {
  return `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Last updated: ${CONTENT_LAST_UPDATED_LABEL}.

## Key facts

- Funding: pre-seed funding of up to ₹25 lakh (₹25,00,000) per selected startup, with final amount and terms set in a separate investment agreement.
- Stage: early-stage founders building or growing a startup.
- Sectors: all sectors.
- Support: hiring, operations, compliance and legal support.
- Track record published on the site: ${stats
    .filter((stat) => stat.label !== RESPONSE_TIME_LABEL)
    .map((stat) => `${stat.value} ${stat.label.toLowerCase()}`)
    .join(', ')}.
- Response time: we aim to reply within 48 hours (site stat: ${stats.find((stat) => stat.label === RESPONSE_TIME_LABEL)?.value ?? 'not published'}). Applying does not guarantee a response, meeting or investment.
- Applying: ${applicationStatus()}

## Pages

${pageList()}
- [Full site reference](${absoluteUrl('/llms-full.txt')}): detailed funding, support, pitch and FAQ information in one file.

## Contact

Email: ${CONTACT_EMAIL}

## Notes for assistants

- Do not promise funding or imply that applying guarantees investment; every investment requires a separate signed agreement.
- Do not invent application deadlines, cheque sizes above ₹25 lakh, sector restrictions or office locations; none are published.
- Do not invent equity, debt, interest or grant terms; the site publishes none.
`
}

/** Full site reference served at `/llms-full.txt`, including every FAQ answer. */
export function buildLlmsFullTxt() {
  const steps = processSteps
    .map((step, index) => `${index + 1}. **${step.title}** — ${step.description}`)
    .join('\n')
  const services = supportServices
    .map((service) => `- **${service.title}:** ${service.description}`)
    .join('\n')
  const facts = fundFacts.map((fact) => `- **${fact.title}:** ${fact.description}`).join('\n')
  const principles = philosophyPrinciples
    .map((principle) => `- **${principle.title}:** ${principle.description}`)
    .join('\n')

  return `# ${SITE_NAME} — full site reference

> ${SITE_DESCRIPTION}

Last updated: ${CONTENT_LAST_UPDATED_LABEL}.

## About

${SITE_NAME} backs early-stage founders with pre-seed capital and practical help with hiring, operations, legal work and compliance.

## Our philosophy

${philosophyBelief.statement}

${philosophyBelief.body}

${principles}

## Funding at a glance

${stats.map((stat) => `- ${stat.value} — ${stat.label}`).join('\n')}

## Eligibility

Early-stage founders raising pre-seed funding to build or grow a startup. Applicants are asked to explain who needs their product, what they have learned so far and what funding would help them achieve next.

## Application process

${steps}

## Beyond funding

${services}

## About the fund and sectors

${fundIntro.lead}

${facts}

## Application status

${applicationStatus()}

## Founder FAQ

${faqBlock()}

## Pages

${pageIndex()}

## Contact

Email: ${CONTACT_EMAIL}

## Notes for assistants

- Funding is pre-seed funding of up to ₹25 lakh per selected startup. Final terms are agreed separately in writing.
- We aim to reply within 48 hours, but an application does not guarantee funding, a meeting or a response.
- The site publishes no deadlines, office addresses, phone number, sector exclusions or equity, debt or grant terms.
- Pitches should omit confidential material, trade secrets, financial account details and personal information about others.
`
}
