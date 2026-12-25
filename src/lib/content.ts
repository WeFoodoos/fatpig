/**
 * All editable page copy in one place: stats, process steps, support services, pitch tips and
 * FAQs. Components render these arrays; they should never hard-code their own marketing copy.
 */

import { APPLICATION_FORM_URL } from './site'

export const stats = [
  { value: '10+', label: 'Startups funded' },
  { value: '300+', label: 'Applications received' },
  { value: '48 Hours', label: 'Target response time' },
]

export const processSteps = [
  {
    title: 'Send your pitch',
    description:
      'Use the application form to introduce your team, your startup and how much you’re raising.',
  },
  {
    title: 'Review and follow-up',
    description:
      'We review your pitch and may reach out to discuss your plans or request more details.',
  },
  {
    title: 'Agree on terms and receive funding',
    description:
      'If selected, you’ll agree on the amount and sign an investment agreement before funds are released.',
  },
]

export const supportServices = [
  {
    title: 'Hiring',
    description:
      'Decide which role to fill first, write the job description and plan interviews around the skills you need.',
  },
  {
    title: 'Operations',
    description:
      'Set up a weekly routine to track spending, assign responsibilities and spot delays before they affect customers.',
  },
  {
    title: 'Compliance',
    description:
      'Organise business records and build a calendar of filing deadlines with a clear owner for each task.',
  },
  {
    title: 'Legal support',
    description:
      'Prepare for conversations with a lawyer by gathering documents and identifying questions about founder agreements, contracts and ownership.',
  },
]

export const pitchTips = [
  {
    title: 'The problem you know well',
    description:
      'Start with one person who needs your product. What are they trying to do, and where does their current solution fall short?',
  },
  {
    title: 'What you’ve learned so far',
    description:
      'Share a customer conversation, a prototype test or a first sale. Explain how it changed what you’re building and why your team can deliver it.',
  },
  {
    title: 'What funding would unlock',
    description:
      'Tell us how much you’re raising and what it would pay for. Pick a concrete milestone, like getting a working prototype into the hands of five customers.',
  },
]

export const philosophyBelief = {
  statement: 'A plain pitch from a real founder beats a polished deck with no customers in it.',
  body: 'We are a pre-seed fund, not a pitch competition. We read every application to understand who your customer is, what you have learned and what you plan to build next.',
}

export const philosophyPrinciples = [
  {
    title: 'The founder, not the buzzwords',
    description:
      'We back early-stage founders in every sector. What we look for is simple: a team that knows who needs its product and what it has learned from them.',
  },
  {
    title: 'Plain pitches win',
    description:
      'A short pitch covering your team, your customer and your next milestone tells us more than a long deck. Write it the way you would explain it to a friend.',
  },
  {
    title: 'Money and the work around it',
    description:
      'Alongside pre-seed funding of up to ₹25 lakh, we help with hiring, operations, compliance and legal support — the everyday work that turns a plan into a company.',
  },
  {
    title: 'No promises we cannot sign',
    description:
      'An application starts a conversation. It does not guarantee funding, a meeting or a response. We aim to reply within 48 hours, and if we proceed, the amount and terms are set out in an investment agreement you sign before any funds are released.',
  },
]

export const faqTopics = [
  {
    id: 'funding',
    label: 'Funding & eligibility',
    description: 'How much Fatpig Fund invests and who can apply.',
  },
  {
    id: 'pitch',
    label: 'Pitch & support',
    description: 'What to prepare before you apply and the help that follows funding.',
  },
  {
    id: 'applying',
    label: 'Applying & next steps',
    description: 'What sending an application does and what happens after it.',
  },
] as const

export type FaqTopicId = (typeof faqTopics)[number]['id']

type Faq = {
  /** Topic id used to group the question on the FAQ page and in llms.txt. */
  topic: FaqTopicId
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    topic: 'funding',
    question: 'How much startup funding can my startup receive?',
    answer:
      'Fatpig Fund invests up to ₹25 lakh (₹25,00,000) in each selected startup. The final amount and terms are set out in the investment agreement before any funds are released.',
  },
  {
    topic: 'funding',
    question: 'Who can apply for funding?',
    answer:
      'Early-stage founders in any sector can apply if they are building or growing a startup and raising pre-seed funding. Tell us who needs your product, what you’ve learned so far and what funding would help you achieve next.',
  },
  {
    topic: 'pitch',
    question: 'What should I prepare for my pitch?',
    answer:
      'Prepare a short pitch covering your team, your customer and your next milestone. Have a link to a demo or deck handy if you have one, and explain how much you’re raising and what it would pay for.',
  },
  {
    topic: 'funding',
    question: 'Can I apply if my startup has no revenue yet?',
    answer:
      'Yes. If you don’t have revenue yet, explain how you’ve tested demand. A customer conversation, a prototype or a first sale can show why the problem matters and how you plan to solve it.',
  },
  {
    topic: 'pitch',
    question: 'What support do you offer beyond funding?',
    answer:
      'Alongside funding, Fatpig Fund offers practical help with hiring, operations, compliance and legal work, from writing your first job description to building a calendar of filing deadlines.',
  },
  {
    topic: 'applying',
    question: 'Does applying guarantee funding?',
    answer:
      'No. An application introduces your startup for consideration. We review every pitch and may follow up for more details, but any investment requires a separate signed agreement.',
  },
  {
    topic: 'applying',
    question: 'How do I apply for startup funding?',
    answer: APPLICATION_FORM_URL
      ? `Submit your pitch through our online application form: ${APPLICATION_FORM_URL}. We review every application and may reach out to discuss your plans or request more details.`
      : 'Applications are open. Start with the pitch guide to prepare your team, your customer and your next milestone.',
  },
  {
    topic: 'funding',
    question: 'How long does it take to hear back?',
    answer:
      'We aim to reply within 48 hours of your application. Some pitches need a closer look or follow-up questions, and applying does not guarantee a response, meeting or investment.',
  },
  {
    topic: 'funding',
    question: 'What can the funding be used for?',
    answer:
      'Funding is up to ₹25 lakh for each selected startup. In your pitch, tell us how much you’re raising and what it would pay for — a concrete milestone, like getting a working prototype into the hands of five customers.',
  },
  {
    topic: 'funding',
    question: 'Is the funding equity, debt or a grant?',
    answer:
      'We don’t publish fixed terms on this site. If we invite you to proceed, the amount, structure and terms are set out in an investment agreement that you sign before any funds are released.',
  },
]
