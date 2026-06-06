'use client'

import { PageShell, Eyebrow } from '../page-shell'

export function WritingPage() {
  return (
    <PageShell>
      <div className="max-w-3xl">
        <Eyebrow>Writing</Eyebrow>
        <h1 className="mt-5 text-balance text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl">
          Essays &amp; architectural whitepapers.
        </h1>
        <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
          Long-form thinking on systems design, civic technology, and building
          products that challenge structural failures.
        </p>
      </div>

      <div className="mt-16 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 py-20 text-center">
        <p className="text-xl font-medium tracking-tight text-foreground">
          Essays and thinking coming soon.
        </p>
        <p className="mt-2 max-w-md text-pretty leading-relaxed text-muted-foreground">
          Leave your email to be notified when the first pieces are published.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            placeholder="your@email.com"
            className="h-11 flex-1 rounded-full border border-border bg-background px-5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-ring"
          />
          <button
            type="submit"
            className="h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Notify Me
          </button>
        </form>
      </div>
    </PageShell>
  )
}
