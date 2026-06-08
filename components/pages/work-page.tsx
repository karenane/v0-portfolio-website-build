'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronDown, Layers, Compass, Sparkles } from 'lucide-react'
import { PageShell, Eyebrow } from '../page-shell'
import { cn } from '@/lib/utils'

const COMPANIES = [
  { name: 'PunterClash', logo: 'punterclash' },
  { name: 'Kuda', logo: 'kuda' },
  { name: 'Invygo', logo: 'invygo' },
  { name: 'Bundle', logo: 'bundle' },
  { name: 'Binance', logo: 'binance' },
  { name: 'Andela', logo: 'andela' },
]

const CASE_STUDIES = [
  {
    slug: 'tarie',
    title: 'Tarié — Modernizing Governance Systems for Africa',
    description: 'Africa\'s first governance intelligence OS — bridging citizens and government through data infrastructure.',
    tags: ['Civic Tech', 'Governance', 'AI', 'Systems Design'],
    bg: 'bg-[#2D1B69]',
    mockupLabel: '[INSERT TARIÉ DASHBOARD SCREENSHOT]',
  },
  {
    slug: 'comms',
    title: 'Comms — Coming Soon',
    description: 'Connecting capital, stories, and creators using entertainment to address systems problems.',
    tags: ['Media', 'Entertainment', 'Systems Design'],
    bg: 'bg-[#1A1A1A]',
    mockupLabel: '[INSERT COMMS VISUALS]',
    disabled: true,
  },
]

const CAPABILITIES = [
  {
    title: 'Design Expertise',
    icon: Layers,
    skills: [
      'Product Strategy',
      'Interaction Design',
      'Design Systems',
      'User Research',
      'Systems Thinking',
      '0→1 Product Building',
    ],
  },
  {
    title: 'Strategy & Leadership',
    icon: Compass,
    skills: [
      'Product Roadmapping',
      'Stakeholder Management',
      'Go-To-Market Strategy',
      'Civic Tech & GovTech',
      'Data-Informed Design',
      'Cross-functional Leadership',
    ],
  },
  {
    title: 'AI-Enabled Building',
    icon: Sparkles,
    skills: [
      'Prototyping & deploying with AI tools',
      'Translating design to production with AI',
      'Debugging & iterating on live products',
      'Prompt engineering for product workflows',
    ],
  },
]

const TOOLS = [
  ['Figma', 'Framer', 'Cursor', 'Vercel', 'Bolt AI', 'Lovable', 'Slack', 'Google Meet', 'Google Workspace', 'Notion', 'Loom'],
  ['Jira', 'Trello', 'Zoom', 'Claude', 'Netlify', 'Supabase', 'Resend', 'Microsoft Excel', 'Cosmos'],
]

function WorkHero() {
  const titles = ['Product Designer', 'Systems Designer', 'Design Engineer', 'Product Manager', 'AI Strategist']
  const [activeTitle, setActiveTitle] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTitle((prev) => (prev + 1) % titles.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] px-6 py-20 text-center">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Product Design & Strategy
        </p>

        <h1 className="mt-8 text-6xl font-medium tracking-tight text-white sm:text-7xl">
          Multidisciplinary
        </h1>

        <div className="mt-4 h-20 sm:h-24 flex items-center justify-center">
          <div className="relative w-full">
            {titles.map((title, idx) => (
              <p
                key={idx}
                className={cn(
                  'absolute inset-0 text-5xl font-medium tracking-tight text-white sm:text-6xl transition-opacity duration-300',
                  activeTitle === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'
                )}
              >
                {title}
              </p>
            ))}
          </div>
        </div>

        <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
          7+ years of 0→1 product expertise at the intersection of design, strategy, business and product.
        </p>

        <button className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#7C3AED] px-7 py-3 text-sm font-medium text-white transition-all hover:bg-[#7C3AED] hover:text-white">
          View Case Studies →
        </button>
      </div>

      <div className="absolute bottom-8 animate-bounce">
        <ChevronDown className="size-5 text-muted-foreground" />
      </div>
    </section>
  )
}

function CompanyBar() {
  return (
    <section className="bg-background py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Some companies I've worked with
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {COMPANIES.map((company) => (
            <div
              key={company.name}
              className="grayscale transition-all hover:grayscale-0"
            >
              <span className="block text-center text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseStudiesSection({
  onOpenCase,
}: {
  onOpenCase?: (slug: string) => void
}) {
  return (
    <section className="bg-background">
      <PageShell>
        <div className="mb-12">
          <h2 className="text-4xl font-medium tracking-tight text-foreground">
            Selected Work
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CASE_STUDIES.map((cs) => (
            <button
              key={cs.title}
              onClick={() => !cs.disabled && onOpenCase?.(cs.slug)}
              disabled={cs.disabled}
              className={cn(
                'group flex flex-col overflow-hidden rounded-2xl border border-border transition-all',
                !cs.disabled && 'hover:-translate-y-1 hover:shadow-lg',
                cs.disabled && 'opacity-60 cursor-not-allowed',
              )}
            >
              <div className={cn('aspect-video w-full flex items-center justify-center', cs.bg)}>
                <span className="text-sm text-foreground/50 text-center px-4">
                  {cs.mockupLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col bg-card p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {cs.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-2 py-1 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-medium tracking-tight text-foreground text-left">
                  {cs.title}
                </h3>

                <p className="mt-2 text-sm text-muted-foreground text-left leading-relaxed">
                  {cs.description}
                </p>

                {!cs.disabled && (
                  <button className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
                    Read Case Study →
                  </button>
                )}

                {cs.disabled && (
                  <span className="mt-6 inline-flex text-sm font-medium text-muted-foreground">
                    Coming Soon
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </PageShell>
    </section>
  )
}

function CapabilitiesSection() {
  return (
    <section className="bg-background">
      <PageShell>
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7C3AED]">
            Capabilities & Stack
          </p>
          <h2 className="mt-4 text-4xl font-medium tracking-tight text-foreground">
            Tech stacks for a rapidly evolving world.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            From product vision to production — the tools and disciplines I bring to every engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-16">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon
            return (
              <div
                key={cap.title}
                className="rounded-2xl border border-border bg-card p-6 animation-fade-in"
              >
                <div className="inline-flex items-center justify-center rounded-lg bg-[#7C3AED]/10 p-3 mb-4">
                  <Icon className="size-6 text-[#7C3AED]" />
                </div>
                <h3 className="text-lg font-medium text-foreground">
                  {cap.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {cap.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 inline-block size-1 rounded-full bg-[#7C3AED]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <style>{`
          @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-100% - 1rem)); }
          }
          @keyframes scroll-right {
            0% { transform: translateX(calc(-100% - 1rem)); }
            100% { transform: translateX(0); }
          }
          .marquee-row-0 {
            animation: scroll-left 30s linear infinite;
          }
          .marquee-row-0:hover {
            animation-play-state: paused;
          }
          .marquee-row-1 {
            animation: scroll-right 35s linear infinite;
          }
          .marquee-row-1:hover {
            animation-play-state: paused;
          }
        `}</style>

        <div className="space-y-4 overflow-hidden">
          {TOOLS.map((row, idx) => (
            <div key={idx} className="flex gap-4 overflow-hidden">
              <div className={`marquee-row-${idx} flex gap-4 whitespace-nowrap`}>
                {[...row, ...row].map((tool, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground hover:bg-accent transition-colors flex-shrink-0"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </PageShell>
    </section>
  )
}

export function WorkPage({
  onOpenCase,
}: {
  onOpenCase?: (slug: string) => void
}) {
  return (
    <div className="flex flex-col">
      <WorkHero />
      <CompanyBar />
      <CaseStudiesSection onOpenCase={onOpenCase} />
      <CapabilitiesSection />
    </div>
  )
}
