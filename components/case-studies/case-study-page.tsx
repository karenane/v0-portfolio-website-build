'use client'

import { ArrowLeft } from 'lucide-react'
import { getCaseStudy } from './data'
import { MediaTheater } from './media-theater'
import { CaseBlock } from './case-blocks'
import { TarieCaseStudy } from './tarie-case-study'

export function CaseStudyPage({
  slug,
  onBack,
}: {
  slug: string
  onBack: () => void
}) {
  if (slug === 'tarie') {
    return <TarieCaseStudy onBack={onBack} />
  }

  const study = getCaseStudy(slug)

  if (!study) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <p className="text-muted-foreground">Case study not found.</p>
        <button
          onClick={onBack}
          className="mt-4 inline-flex items-center gap-2 text-sm text-foreground hover:opacity-70"
        >
          <ArrowLeft className="size-4" /> Back to work
        </button>
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      {/* Back */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Back to work
      </button>

      {/* Hero */}
      <header className="mt-12">
        <h1 className="max-w-4xl text-balance text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-6xl">
          {study.title}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {study.summary}
        </p>

        {/* Meta grid */}
        <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {study.meta.map((m) => (
            <div key={m.label} className="bg-card p-6">
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {m.label}
              </dt>
              <dd className="mt-3 text-pretty leading-snug text-foreground">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Media Theater */}
      <div className="mt-10">
        <MediaTheater study={study} />
      </div>

      {/* Modular blocks */}
      <div className="mt-24 flex flex-col gap-24">
        {study.blocks.map((block, i) => (
          <CaseBlock key={i} block={block} />
        ))}
      </div>
    </article>
  )
}
