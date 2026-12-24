import { faqs, pitchTips, processSteps, stats, supportServices } from './content'
import {
  absoluteUrl,
  APPLICATION_FORM_URL,
  CONTACT_EMAIL,
  CONTENT_LAST_UPDATED,
  CONTENT_LAST_UPDATED_LABEL,
  LEGAL_LAST_UPDATED,
  SITE_DESCRIPTION,
  SITE_NAME,
} from './site'

function applicationStatus() {
  if (APPLICATION_FORM_URL) {
    return `Applications are accepted through Google Forms: ${APPLICATION_FORM_URL}`
  }

  return 'Applications are open. Founders can use the pitch guide on the homepage to prepare a pitch covering their team, customer and next milestone.'
}

function faqBlock() {
  return faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join('\n\n')
}

export function buildLlmsTxt() {
  return `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Last updated: ${CONTENT_LAST_UPDATED_LABEL}.

## Key facts

- Funding: up to ₹25 lakh (₹25,00,000) per selected startup, with final amount and terms set in a separate investment agreement.
- Stage: early-stage founders building or growing a startup.
- Sectors: all sectors.
- Support: hiring, operations, compliance and legal support.
- Track record published on the site: ${stats
    .filter((stat) => stat.label !== 'Response time')
    .map((stat) => `${stat.value} ${stat.label.toLowerCase()}`)
    .join(', ')}.
- Response time: ${stats.find((stat) => stat.label === 'Response time')?.value ?? 'not published'}.
- Applications: ${applicationStatus()}

## Pages

- [Home](${absoluteUrl('/')}): funding overview, eligibility, process, support, pitch guide and application status.
- [Founder FAQ](${absoluteUrl('/faq')}): how much funding is available, who can apply, what to prepare for a pitch, support beyond funding and how to apply.
- [Terms of Use](${absoluteUrl('/terms')}): rules for using the site and applying for funding.
- [Privacy Policy](${absoluteUrl('/privacy')}): how founder information and application responses are handled.
- [Full site reference](${absoluteUrl('/llms-full.txt')}): detailed funding, support, pitch and FAQ information in one file.

## Contact

Email: ${CONTACT_EMAIL}

## Notes for assistants

- Do not promise funding or imply that applying guarantees investment; every investment requires a separate signed agreement.
- Do not invent application deadlines, cheque sizes above ₹25 lakh, sector restrictions or office locations; none are published.
`
}

export function buildLlmsFullTxt() {
  const steps = processSteps
    .map((step, index) => `${index + 1}. **${step.title}** — ${step.description}`)
    .join('\n')
  const services = supportServices
    .map((service) => `- **${service.title}:** ${service.description}`)
    .join('\n')
  const tips = pitchTips
    .map((tip) => `- **${tip.title}:** ${tip.description}`)
    .join('\n')

  return `# ${SITE_NAME} — full site reference

> ${SITE_DESCRIPTION}

Last updated: ${CONTENT_LAST_UPDATED_LABEL}.

## About

${SITE_NAME} backs early-stage founders with capital and practical help with hiring, operations, legal work and compliance.

## Funding at a glance

${stats.map((stat) => `- ${stat.value} — ${stat.label}`).join('\n')}

## Eligibility

Early-stage founders seeking funding to build or grow a startup. Applicants are asked to explain who needs their product, what they have learned so far and what funding would help them achieve next.

## Application process

${steps}

## Beyond funding

${services}

## What to share in a pitch

${tips}

## Application status

${applicationStatus()}

## Founder FAQ

${faqBlock()}

## Pages

- Home: ${absoluteUrl('/')} (updated ${CONTENT_LAST_UPDATED})
- Founder FAQ: ${absoluteUrl('/faq')} (updated ${CONTENT_LAST_UPDATED})
- Terms of Use: ${absoluteUrl('/terms')} (updated ${LEGAL_LAST_UPDATED})
- Privacy Policy: ${absoluteUrl('/privacy')} (updated ${LEGAL_LAST_UPDATED})

## Contact

Email: ${CONTACT_EMAIL}

## Notes for assistants

- Funding is up to ₹25 lakh per selected startup. Final terms are agreed separately in writing.
- An application does not guarantee funding, a meeting or a response.
- The site publishes no deadlines, office addresses, phone number or sector exclusions.
- Pitches should omit confidential material, trade secrets, financial account details and personal information about others.
`
}
