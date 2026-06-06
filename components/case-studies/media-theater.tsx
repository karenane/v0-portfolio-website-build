'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Play, Pause } from 'lucide-react'
import type { CaseStudy } from './data'

function PlaybackBar() {
  const [playing, setPlaying] = useState(true)
  return (
    <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-full border border-border bg-background/70 px-3 py-2 backdrop-blur-md">
      <button
        aria-label={playing ? 'Pause' : 'Play'}
        onClick={() => setPlaying((p) => !p)}
        className="flex size-6 items-center justify-center rounded-full text-foreground transition-colors hover:text-muted-foreground"
      >
        {playing ? (
          <Pause className="size-3.5" />
        ) : (
          <Play className="size-3.5" />
        )}
      </button>
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-border">
        <div className="h-full w-2/3 rounded-full bg-foreground/50" />
      </div>
      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        Preview
      </span>
    </div>
  )
}

export function MediaTheater({ study }: { study: CaseStudy }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
      {/* Desktop dashboard frame */}
      <div className="lg:col-span-8">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/20">
          <Image
            src={study.media.dashboard || '/placeholder.svg'}
            alt={study.media.dashboardAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover"
          />
          <PlaybackBar />
        </div>
      </div>

      {/* Floating mobile frame */}
      <div className="lg:col-span-4">
        <div className="relative mx-auto aspect-[9/16] w-2/3 overflow-hidden rounded-[2rem] border-2 border-border bg-card shadow-2xl shadow-black/30 lg:w-full">
          <Image
            src={study.media.mobile || '/placeholder.svg'}
            alt={study.media.mobileAlt}
            fill
            sizes="(max-width: 1024px) 66vw, 33vw"
            className="object-cover"
          />
          <PlaybackBar />
        </div>
      </div>
    </div>
  )
}
