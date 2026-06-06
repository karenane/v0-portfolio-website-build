'use client'

import { useState } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { PageShell, Eyebrow } from '../page-shell'

export function ContactPage() {
  const [sent, setSent] = useState(false)

  return (
    <PageShell>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left */}
        <div>
          <Eyebrow>Connect</Eyebrow>
          <h1 className="mt-5 text-balance text-5xl font-medium leading-tight tracking-tight text-foreground sm:text-6xl">
            Let&apos;s Talk.
          </h1>
          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Let&apos;s talk about staff design, AI product, product leadership,
            governance innovation, or building things that matter.
          </p>

          <div className="mt-8 flex items-center gap-2 text-muted-foreground">
            <MapPin className="size-4" />
            <span className="text-sm">Based in Nigeria. Working globally.</span>
          </div>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="group mt-8 flex max-w-sm items-center justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:bg-accent"
          >
            <div>
              <p className="font-medium tracking-tight text-foreground">
                LinkedIn
              </p>
              <p className="text-sm text-muted-foreground">
                /in/karen-iyakoregha
              </p>
            </div>
            <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2">
            <span className="size-2 rounded-full bg-[oklch(0.6_0.13_150)]" />
            <span className="text-sm text-muted-foreground">
              Available for new opportunities
            </span>
          </div>
        </div>

        {/* Right form */}
        <div className="rounded-2xl border border-border bg-card p-7 sm:p-9">
          <h2 className="text-xl font-medium tracking-tight text-foreground">
            Send a message
          </h2>

          {sent ? (
            <p className="mt-8 text-pretty leading-relaxed text-muted-foreground">
              Thank you — your message has been noted. I&apos;ll get back to you
              shortly.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="mt-6 flex flex-col gap-5"
            >
              <Field label="Name">
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  className="h-11 w-full rounded-lg border border-border bg-background px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-ring"
                />
              </Field>
              <Field label="Email">
                <input
                  required
                  type="email"
                  placeholder="your@email.com"
                  className="h-11 w-full rounded-lg border border-border bg-background px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-ring"
                />
              </Field>
              <Field label="What do you want to talk about?">
                <textarea
                  required
                  rows={5}
                  placeholder="Tell me what's on your mind..."
                  className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-ring"
                />
              </Field>
              <button
                type="submit"
                className="mt-1 h-12 rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </PageShell>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  )
}
