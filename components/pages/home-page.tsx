'use client'

import Image from 'next/image'
import type { PageKey } from './nav-items'

export function HomePage({
  onNavigate,
}: {
  onNavigate: (page: PageKey) => void
}) {
  return (
    <section className="grid min-h-[calc(100vh-4rem)] grid-cols-1 lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-16 lg:px-16 lg:py-0">
        <div className="max-w-xl">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Staff Product Designer &amp; Systems Thinker
          </p>
          <h1 className="text-balance text-4xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            I find the structural failures others overlook — then design and
            build the systems to fix them.
          </h1>
          <p className="mt-8 text-pretty text-base leading-relaxed text-muted-foreground">
            Leveraging a systems-thinking mindset, years of 0-to-1 building, and
            AI-enabled velocity to help ambitious teams ship world-class user
            experiences and strategic product architectures. Available for Staff
            Design, AI Product, and Product Management roles globally.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              onClick={() => onNavigate('work')}
              className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View My Work
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="text-sm font-medium text-foreground underline decoration-border underline-offset-[6px] transition-colors hover:decoration-foreground"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>

      <div className="relative min-h-[60vh] lg:min-h-full">
        <Image
          src="/portrait-editorial.png"
          alt="Karen Iyakoregha, Staff Product Designer"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </div>
    </section>
  )
}
