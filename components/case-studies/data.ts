export type MetaItem = { label: string; value: string }

export type Block =
  | {
      type: 'context'
      heading: string
      paragraphs: string[]
      insight?: string
    }
  | {
      type: 'grid'
      heading?: string
      columns: { label: string; title: string; body: string }[]
    }
  | {
      type: 'blueprint'
      caption: string
      image: string
      alt: string
    }
  | {
      type: 'callout'
      quote: string
      attribution: string
    }

export type CaseStudy = {
  slug: string
  title: string
  summary: string
  meta: MetaItem[]
  media: {
    dashboard: string
    dashboardAlt: string
    mobile: string
    mobileAlt: string
  }
  blocks: Block[]
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'tarie',
    title: 'Tarié — Governance Intelligence Layer',
    summary:
      'Designing the civic infrastructure that lets citizens generate data and forces governments to listen.',
    meta: [
      { label: 'Role / Discipline', value: 'Founder, Systems & Product Design' },
      { label: 'Timeline', value: '2024 — Present' },
      { label: 'Core Impact', value: 'Civic trust infrastructure' },
      {
        label: 'The Structural Problem',
        value: 'Community priorities never reach policy rooms.',
      },
    ],
    media: {
      dashboard: '/case/tarie-dashboard.png',
      dashboardAlt: 'Tarié governance analytics dashboard',
      mobile: '/case/tarie-mobile.png',
      mobileAlt: 'Tarié citizen participation mobile app',
    },
    blocks: [
      {
        type: 'context',
        heading: '01 / The Structural Failure',
        paragraphs: [
          'Citizens lack the means to verify government claims, and governments struggle to prove their impact. Because community priorities never reach policy rooms, the resulting gap is filled with misinformation and broken trust.',
          'This is not a technology problem first — it is a governance problem. The infrastructure for structured, accountable civic participation simply did not exist.',
        ],
        insight:
          'The most critical infrastructure gap in African development isn’t technological — it’s governance.',
      },
      {
        type: 'grid',
        heading: 'System architecture',
        columns: [
          {
            label: 'Layer 01',
            title: 'Proposal Engine',
            body: 'Citizens propose projects with structured inputs that convert raw need into verifiable, comparable data.',
          },
          {
            label: 'Layer 02',
            title: 'Priority Voting',
            body: 'A weighted voting model surfaces genuine community priorities and routes them directly to policy rooms.',
          },
          {
            label: 'Layer 03',
            title: 'Delivery Tracking',
            body: 'Transparent delivery verification closes the loop between promise and proof, rebuilding trust over time.',
          },
        ],
      },
      {
        type: 'blueprint',
        caption: 'Governance data flow — from citizen signal to verified delivery.',
        image: '/case/tarie-blueprint.png',
        alt: 'Tarié governance system architecture blueprint',
      },
      {
        type: 'context',
        heading: '02 / The PM Strategy',
        paragraphs: [
          'Tarié isn’t just another app; it’s the infrastructure for modern governance. The platform empowers Nigerians to propose projects, vote on priorities, and track delivery — bringing structure and transparency to civic participation for the first time.',
          'Every flow was designed to lower the friction of participation while raising the integrity of the underlying data, so that the resulting signal is strong enough to influence real policy.',
        ],
      },
      {
        type: 'callout',
        quote:
          'We’re helping design the table where African communities are architects of their own development, not recipients of it.',
        attribution: 'Karen Iyakoregha — Founder',
      },
    ],
  },
  {
    slug: 'kuda',
    title: 'Kuda — Retail Banking Redesign',
    summary:
      'Re-architecting onboarding and statements to lift retention and conversion across millions of users.',
    meta: [
      { label: 'Role / Discipline', value: 'Product Design Lead' },
      { label: 'Timeline', value: '2021 — 2022' },
      { label: 'Core Impact', value: '+87% day-30 retention' },
      {
        label: 'The Structural Problem',
        value: 'Onboarding and statements quietly capped growth.',
      },
    ],
    media: {
      dashboard: '/case/kuda-dashboard.png',
      dashboardAlt: 'Kuda retail banking dashboard redesign',
      mobile: '/case/kuda-mobile.png',
      mobileAlt: 'Kuda mobile banking app flow',
    },
    blocks: [
      {
        type: 'context',
        heading: '01 / The Structural Failure',
        paragraphs: [
          'A retail bank serving millions was losing users in the first thirty days. The interfaces worked, but the architecture underneath them — how information was sequenced, how statements were rendered, how trust was established — was quietly limiting growth.',
          'Rather than redecorating screens, the work started by re-modeling the underlying flows that determined whether a new user stayed or churned.',
        ],
        insight:
          'You can’t patch your way out of a structural problem. The numbers move when the architecture changes.',
      },
      {
        type: 'grid',
        heading: 'Where the numbers moved',
        columns: [
          {
            label: 'Metric 01',
            title: '87% retention',
            body: 'Increase in day-30 retention through rapid, iterative prototyping of retail mobile flows.',
          },
          {
            label: 'Metric 02',
            title: '85% conversion',
            body: 'Lift in user conversion driven by a complete structural redesign of the bank statement interface.',
          },
          {
            label: 'Metric 03',
            title: '65% clarity',
            body: 'Improvement in functionality and data-processing clarity across Open API and dashboard infrastructure.',
          },
        ],
      },
      {
        type: 'blueprint',
        caption: 'Onboarding flow map and statement redesign system.',
        image: '/case/kuda-blueprint.png',
        alt: 'Kuda UI design system and onboarding blueprint',
      },
      {
        type: 'context',
        heading: '02 / The Craft',
        paragraphs: [
          'The redesigned statement turned a dense, distrusted document into a legible, scannable interface — directly lifting conversion on the flows that depended on it.',
          'Across the dashboard and Open API surfaces, clearer data models made the entire product feel more trustworthy, which is the real currency of retail banking.',
        ],
      },
      {
        type: 'callout',
        quote:
          'Trust is the real product in fintech. Every structural decision either earns it or quietly spends it.',
        attribution: 'Karen Iyakoregha — Product Design Lead',
      },
    ],
  },
]

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug)
}
