'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { PageShell, Eyebrow } from '../page-shell'

const VENTURES = [
  {
    name: 'Tarié',
    headline: 'Modernizing Governance Systems',
    body: "Designing Africa's governance intelligence layer — so that citizens generate data, and governments finally have to listen.",
    logo: '/tarie-logo.png',
    bg: 'bg-[oklch(0.36_0.07_150)]',
  },
  {
    name: 'Comms',
    headline: 'Repairing Systems Through Story',
    body: 'Building the connective tissue between African capital, stories, and creators — using entertainment to repair broken systems.',
    logo: null,
    bg: 'bg-secondary',
  },
]

export function VenturesPage() {
  return (
    <PageShell>
      <div className="max-w-3xl">
        <Eyebrow>Ventures</Eyebrow>
        <h1 className="mt-5 text-balance text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl">
          Systemic building, not just products.
        </h1>
        <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
          The ventures I build are bets on better systems — infrastructure for
          governance, capital, and culture across Africa and developing
          economies.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {VENTURES.map((v) => (
          <article
            key={v.name}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
          >
            <div
              className={`relative flex aspect-[16/10] items-center justify-center ${v.bg}`}
            >
              {v.logo ? (
                <Image
                  src={v.logo}
                  alt={`${v.name} logo`}
                  width={220}
                  height={140}
                  className="h-auto w-40 object-contain"
                />
              ) : (
                <span className="text-3xl font-semibold tracking-tight text-secondary-foreground">
                  Comms
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {v.name}
              </p>
              <h2 className="mt-3 text-2xl font-medium tracking-tight text-foreground">
                {v.headline}
              </h2>
              <p className="mt-4 flex-1 text-pretty leading-relaxed text-muted-foreground">
                {v.body}
              </p>
              <a
                href="#"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
              >
                Learn More
                <ArrowRight className="size-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  )
}
