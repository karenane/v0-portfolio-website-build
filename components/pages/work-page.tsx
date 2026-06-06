'use client'

import { ArrowUpRight } from 'lucide-react'
import { PageShell, Eyebrow } from '../page-shell'
import { CapabilitiesAccordion } from '../capabilities-accordion'
import { cn } from '@/lib/utils'

const CLIENTS = ['Invygo', 'Kuda', 'Binance', 'Bundle', 'Andela', 'Tarié']

type BentoItem = {
  company: string
  metric: string
  body: string
  span?: string
}

const BENTO: BentoItem[] = [
  {
    company: 'Kuda',
    metric: '87%',
    body: 'increase in day-30 user retention rates achieved through rapid iterative prototyping of retail mobile application flows.',
    span: 'lg:col-span-2',
  },
  {
    company: 'Invygo',
    metric: '33.4%',
    body: 'expansion of the active user base engineered by optimizing marketplace discovery flows.',
  },
  {
    company: 'Bundle / Binance',
    metric: '500K+',
    body: 'users added while driving expansion from 2 to 36 countries.',
  },
  {
    company: 'Kuda',
    metric: '85%',
    body: 'increase in user conversion driven by a complete structural redesign of the digital bank statement interface.',
  },
  {
    company: 'Invygo',
    metric: '60%',
    body: 'reduction in front-end implementation time by designing and localizing automated multilingual UI systems.',
  },
  {
    company: 'Kuda',
    metric: '65%',
    body: 'improvement in system functionality and data-processing clarity across Open API and dashboard infrastructures.',
    span: 'lg:col-span-2',
  },
]

const CASE_STUDIES = [
  {
    slug: 'tarie',
    title: 'Tarié — Governance Intelligence Layer',
    description:
      'Designing the civic infrastructure that lets citizens generate data and forces governments to listen.',
    tags: ['Systems Design', 'Product Strategy', 'Civic Tech'],
  },
  {
    slug: 'kuda',
    title: 'Kuda — Retail Banking Redesign',
    description:
      'Re-architecting onboarding and statements to lift retention and conversion across millions of users.',
    tags: ['Interaction Design', 'Design Systems', '0→1'],
  },
]

export function WorkPage({
  onOpenCase,
}: {
  onOpenCase?: (slug: string) => void
}) {
  return (
    <PageShell>
      {/* Overview */}
      <div className="max-w-3xl">
        <Eyebrow>Work</Eyebrow>
        <h1 className="mt-5 text-balance text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl">
          Shipping product impact by fixing the architecture underneath.
        </h1>
        <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
          My work sits where product management, systems thinking, and craft
          meet. I diagnose the structural problems that quietly limit growth,
          then design and build the flows, systems, and strategies that move the
          numbers — across fintech, mobility, crypto, and civic technology.
        </p>
      </div>

      {/* Client roster */}
      <div className="mt-16 border-y border-border py-8">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Selected companies
        </p>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
          {CLIENTS.map((c) => (
            <span
              key={c}
              className="text-xl font-medium tracking-tight text-foreground/80"
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Bento impact grid */}
      <div className="mt-16">
        <h2 className="mb-8 text-2xl font-medium tracking-tight text-foreground">
          Impact overview
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {BENTO.map((item, i) => (
            <div
              key={i}
              className={cn(
                'flex flex-col justify-between rounded-2xl border border-border bg-card p-7',
                item.span,
              )}
            >
              <div>
                <p className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                  {item.metric}
                </p>
                <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
              <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {item.company}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Case studies */}
      <div className="mt-16">
        <h2 className="mb-8 text-2xl font-medium tracking-tight text-foreground">
          Selected case studies
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {CASE_STUDIES.map((cs) => (
            <button
              key={cs.title}
              type="button"
              onClick={() => onOpenCase?.(cs.slug)}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-8 text-left transition-colors hover:bg-accent"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-medium tracking-tight text-foreground">
                    {cs.title}
                  </h3>
                  <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                  {cs.description}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {cs.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Capabilities */}
      <div className="mt-20">
        <Eyebrow>Capabilities</Eyebrow>
        <h2 className="mb-10 mt-5 text-balance text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Tech stacks for a rapidly evolving world.
        </h2>
        <CapabilitiesAccordion />
      </div>
    </PageShell>
  )
}
