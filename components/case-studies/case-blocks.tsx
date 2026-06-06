import Image from 'next/image'
import type { Block } from './data'

function ContextSplit({
  block,
}: {
  block: Extract<Block, { type: 'context' }>
}) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <h2 className="sticky top-24 font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
          {block.heading}
        </h2>
      </div>
      <div className="lg:col-span-8">
        <div className="max-w-2xl">
          {block.paragraphs.map((p, i) => (
            <p
              key={i}
              className="mb-6 text-pretty text-lg leading-relaxed text-foreground/90 last:mb-0"
            >
              {p}
            </p>
          ))}
          {block.insight && (
            <p className="mt-8 border-l-2 border-foreground/30 pl-5 text-pretty text-xl italic leading-relaxed text-foreground">
              {block.insight}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function DataGrid({ block }: { block: Extract<Block, { type: 'grid' }> }) {
  return (
    <div>
      {block.heading && (
        <h2 className="mb-10 text-2xl font-medium tracking-tight text-foreground">
          {block.heading}
        </h2>
      )}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
        {block.columns.map((col, i) => (
          <div key={i} className="bg-card p-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {col.label}
            </p>
            <h3 className="mt-4 text-xl font-medium tracking-tight text-foreground">
              {col.title}
            </h3>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
              {col.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Blueprint({
  block,
}: {
  block: Extract<Block, { type: 'blueprint' }>
}) {
  return (
    <figure>
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-accent">
        <Image
          src={block.image || '/placeholder.svg'}
          alt={block.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <figcaption className="mt-4 text-center font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {block.caption}
      </figcaption>
    </figure>
  )
}

function Callout({ block }: { block: Extract<Block, { type: 'callout' }> }) {
  return (
    <blockquote className="mx-auto max-w-4xl rounded-3xl border border-border bg-card p-10 text-center sm:p-14">
      <p className="text-balance text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-3xl">
        “{block.quote}”
      </p>
      <footer className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {block.attribution}
      </footer>
    </blockquote>
  )
}

export function CaseBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'context':
      return <ContextSplit block={block} />
    case 'grid':
      return <DataGrid block={block} />
    case 'blueprint':
      return <Blueprint block={block} />
    case 'callout':
      return <Callout block={block} />
    default:
      return null
  }
}
