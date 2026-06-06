'use client'

import Image from 'next/image'
import { PageShell, Eyebrow } from '../page-shell'

const CERTIFICATIONS = [
  {
    title: 'Google UX Design Professional Certificate',
    issuer: 'Google',
    year: '2021',
  },
  {
    title: 'Product Management Certification',
    issuer: 'Product School',
    year: '2022',
  },
  {
    title: 'Design Leadership Program',
    issuer: 'IDEO U',
    year: '2023',
  },
  {
    title: 'AI for Product Innovation',
    issuer: 'Reforge',
    year: '2024',
  },
]

export function AboutPage() {
  return (
    <PageShell>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl lg:sticky lg:top-24 lg:self-start">
          <Image
            src="/portrait-editorial.png"
            alt="Karen Iyakoregha"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-center"
          />
        </div>

        <div>
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-5 text-balance text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl">
            The Long Version
          </h1>

          <div className="mt-8 space-y-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            <p>
              I&apos;m Karen — a founder and designer building systems that
              close the gap between governments and citizens. After seven years
              designing solutions that served millions across tech ecosystems, I
              realized the most critical infrastructure gap wasn&apos;t
              technological — it was governance, in Nigeria and across Africa.
            </p>
            <p>
              My career began in 0-to-1 building: shipping retail banking flows
              at Kuda, scaling marketplace discovery at Invygo, and growing
              crypto products across dozens of countries with Bundle and
              Binance. Over time, the work shifted from individual screens to
              the systems behind them — design systems, product strategy, and
              the organizational architecture that decides whether good ideas
              ever reach users.
            </p>
            <p>
              That trajectory pulled me toward systems and policy. Citizens lack
              the means to verify government claims, and community priorities
              rarely reach policy rooms. This is the problem Tarié solves — civic
              infrastructure that brings structure and transparency to
              participation for the first time.
            </p>
            <p>
              Today I work at the intersection of staff-level design, AI product
              building, and product management — helping ambitious teams ship
              world-class experiences while designing the systems that let
              communities become architects of their own development.
            </p>
          </div>

          {/* Currently */}
          <div className="mt-12 border-t border-border pt-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Currently
            </p>
            <ul className="mt-5 space-y-3">
              <li className="flex items-baseline gap-3 text-foreground">
                <span className="size-1.5 shrink-0 translate-y-1.5 rounded-full bg-foreground" />
                <span className="text-lg">Building Tarié</span>
              </li>
              <li className="flex items-baseline gap-3 text-foreground">
                <span className="size-1.5 shrink-0 translate-y-1.5 rounded-full bg-foreground" />
                <span className="text-lg">
                  Open to Staff Design, AI Product, &amp; PM roles
                </span>
              </li>
            </ul>
          </div>

          {/* Certifications */}
          <div className="mt-12 border-t border-border pt-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Certifications
            </p>
            <ul className="mt-5 divide-y divide-border">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div>
                    <p className="text-base font-medium tracking-tight text-foreground">
                      {cert.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="font-mono text-xs tracking-widest text-muted-foreground">
                    {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-12 text-sm text-muted-foreground">
            Based in Nigeria. Working globally.
          </p>
        </div>
      </div>
    </PageShell>
  )
}
