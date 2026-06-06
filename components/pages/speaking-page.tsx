'use client'

import { ArrowRight } from 'lucide-react'
import { PageShell, Eyebrow } from '../page-shell'

const EVENTS = [
  { type: 'Conference', topic: 'Designing for Civic Trust' },
  { type: 'Panel', topic: 'African Systems Thinking' },
  { type: 'Podcast', topic: 'Building Govtech from 0→1' },
  { type: 'Keynote', topic: 'Structural Failures & Product' },
  { type: 'Workshop', topic: 'AI-Enabled Product Velocity' },
  { type: 'Fireside', topic: 'From Designer to Founder' },
]

export function SpeakingPage() {
  return (
    <PageShell>
      <div className="max-w-3xl">
        <Eyebrow>Speaking</Eyebrow>
        <h1 className="mt-5 text-balance text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl">
          Speaking &amp; Conversations
        </h1>
        <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
          I speak on governance design, civic technology, African systems
          thinking, and building products that challenge structural failures.
          Available for conferences, panels, and podcasts globally.
        </p>
        <a
          href="#"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
        >
          Invite Me To Speak
          <ArrowRight className="size-4" />
        </a>
      </div>

      <div className="mt-16">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Selected appearances
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((e) => (
            <div
              key={e.topic}
              className="flex aspect-[4/3] flex-col justify-between rounded-2xl border border-border bg-card p-6"
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {e.type}
              </span>
              <h3 className="text-xl font-medium leading-snug tracking-tight text-foreground">
                {e.topic}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
