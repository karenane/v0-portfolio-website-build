'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem Statement' },
  { id: 'systems-problem', label: 'The Systems Problem' },
  { id: 'innovation', label: 'The Innovation' },
  { id: 'the-bet', label: 'The Bet' },
  { id: 'what-was-built', label: 'What Was Built' },
  { id: 'ongoing-learning', label: 'Ongoing Learning' },
]

const TAGS = [
  'AI for GovTech',
  'Systems Design',
  'Product Management',
  'Civic Tech',
  'Design Engineering',
  'Systems Thinking',
  'Product Marketing',
]

const WORK_STREAMS = [
  {
    label: 'Systems Design & Strategy',
    body: 'Breaking down a structural systems problem into an actionable product roadmap — identifying the key stakeholders, mapping the system\'s failure points, and defining how technology could intervene and for whom.',
  },
  {
    label: 'Product Management',
    body: 'Applied first-principles thinking and systems thinking to define the problem scope, prioritize the MVP, and sequence what gets built and why.',
  },
  {
    label: 'Design Engineering',
    body: 'Built the prototype using AI-assisted design and development tools — translating governance logic into working product flows.',
  },
  {
    label: 'Product Marketing & Systems Thinking',
    body: 'Developed the positioning and communication strategy grounded in civic education — because ignorance of how the system truly works has historically benefited those in power.',
  },
]

const STATUS_CARDS = [
  {
    title: 'Pilot',
    subtitle: 'Delta State, 25 LGAs',
    status: 'Active conversations',
    color: '#22c55e',
  },
  {
    title: 'Fundraising',
    subtitle: 'Applying to accelerators & incubators',
    status: 'In progress',
    color: '#7C3AED',
  },
  {
    title: 'Elections',
    subtitle: 'Nigeria General Elections Jan/Feb 2027',
    status: 'Strategic window',
    color: '#f59e0b',
  },
]

const DASHBOARD_IMAGES = [
  {
    src: '/case/Overview_Governance_Intelligence.png',
    alt: 'Tarié Governance Intelligence Dashboard — Executive Overview',
    label: 'Executive Overview',
  },
  {
    src: '/case/Citizens_Reports.png',
    alt: 'Tarié Citizen Reports Feed',
    label: 'Citizen Reports Feed',
  },
  {
    src: '/case/Project_Accountability.png',
    alt: 'Tarié Projects & Discrepancy Tracker',
    label: 'Project Accountability',
  },
  {
    src: '/case/Democraphics_&_Participation.png',
    alt: 'Tarié Demographics & Participation',
    label: 'Demographics & Participation',
  },
  {
    src: '/case/Intelligence___AI_Analyst.png',
    alt: 'Tarié Intelligence AI Analyst Workspace',
    label: 'Tarié Intelligence / AI Analyst',
  },
]

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, inView }
}

function useCountUp(target: number, suffix: string, duration = 1800, active = false) {
  const [display, setDisplay] = useState('0')
  useEffect(() => {
    if (!active) return
    let start: number | null = null
    const step = (ts: number) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(eased * target)
      setDisplay(current.toLocaleString() + suffix)
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [active, target, suffix, duration])
  return display
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
      {children}
    </p>
  )
}

function StatBlock() {
  const { ref, inView } = useInView(0.4)
  const pop = useCountUp(240, 'M+', 1600, inView)
  const lga = useCountUp(774, '', 1600, inView)
  const under35 = useCountUp(35, '%', 1400, inView)

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#e5e3df] bg-[#e5e3df] sm:grid-cols-3">
      {[
        { value: pop, label: "Nigeria's Population" },
        { value: lga, label: 'Local Government Areas' },
        { value: under35, label: 'Population Under 35' },
      ].map((stat, i) => (
        <div key={i} className="bg-[#FAFAF9] px-8 py-10">
          <p className="text-5xl font-bold tracking-tight text-[#1A1A1A] sm:text-6xl">
            {stat.value === '0' ? (i === 0 ? '0M+' : i === 2 ? '0%' : '0') : stat.value}
          </p>
          <p className="mt-2 text-sm text-[#666]">{stat.label}</p>
        </div>
      ))}
    </section>
  )
}

function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const { ref, inView } = useInView(0.1)
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={cn(
        'transition-all duration-700',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6',
        className,
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function MobileNav({ active }: { active: string }) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  return (
    <div className="sticky top-16 z-40 -mx-6 overflow-x-auto border-b border-[#e5e3df] bg-[#FAFAF9] px-6 lg:hidden">
      <div className="flex gap-6 py-3">
        {NAV_SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => scrollTo(s.id)}
            className={cn(
              'shrink-0 text-sm transition-colors',
              active === s.id ? 'font-medium text-[#7C3AED]' : 'text-[#888]',
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function DesktopNav({ active }: { active: string }) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  return (
    <aside className="sticky top-20 self-start">
      <nav className="flex flex-col gap-1 border-l border-[#e5e3df] pl-6">
        {NAV_SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => scrollTo(s.id)}
            className={cn(
              'py-1.5 text-left text-sm transition-all',
              active === s.id
                ? 'font-medium text-[#7C3AED]'
                : 'text-[#888] hover:text-[#1A1A1A]',
            )}
          >
            {s.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export function TarieCaseStudy({ onBack }: { onBack: () => void }) {
  const [activeSection, setActiveSection] = useState('overview')
  const [activeTab, setActiveTab] = useState(0)

  useEffect(() => {
    const sectionEls = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
    )
    sectionEls.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <article className="min-h-screen bg-[#FAFAF9]">
      {/* HERO */}
      <div className="border-b-2 border-[#7C3AED]">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-10 lg:px-10">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#888] transition-colors hover:text-[#1A1A1A]"
          >
            <ArrowLeft className="size-4" /> Back to Work
          </button>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <div className="flex flex-wrap gap-2">
                {TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#7C3AED]/30 px-3 py-1 text-xs text-[#7C3AED]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-[#1A1A1A] sm:text-5xl lg:text-6xl">
                Tarié — Modernizing Governance Systems for Africa
              </h1>

              <p className="mt-5 font-mono text-sm text-[#666]">
                Founder · End-to-End Product Designer · Systems Thinker · Design Engineer
              </p>
              <p className="mt-1 font-mono text-sm text-[#888]">2023 – Present</p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2">
                <span className="size-2 animate-pulse rounded-full bg-green-500" />
                <span className="text-sm text-green-700">Pilot Active — Delta State, Nigeria</span>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#e5e3df] shadow-2xl shadow-black/10">
              <Image
                src="/case/Overview_Governance_Intelligence.png"
                alt="Tarié Governance Intelligence Dashboard"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      {/* BODY: sticky nav + content */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Mobile nav (sticky below header) */}
        <MobileNav active={activeSection} />

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[200px_1fr] lg:gap-20">
          {/* Desktop nav column */}
          <div className="hidden lg:block">
            <DesktopNav active={activeSection} />
          </div>

          {/* Content column */}
          <div>

            {/* SECTION 1: OVERVIEW */}
            <section id="overview" className="py-24">
              <FadeIn>
                <SectionLabel>01 / Overview</SectionLabel>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                  The scale of the opportunity.
                </h2>
              </FadeIn>

              <FadeIn delay={100} className="mt-10">
                <StatBlock />
              </FadeIn>

              <FadeIn delay={150} className="mt-10">
                <p className="max-w-[680px] text-lg leading-[1.75] text-[#1A1A1A]">
                  Through modernizing governance infrastructure, over 200 million people can have
                  direct, modernized channels to influence policies that affect their everyday lives
                  — propose, track, and verify development projects for their communities, and
                  communicate with their elected government officials through the Tarié Governance OS.
                </p>
              </FadeIn>
            </section>

            {/* SECTION 2: PROBLEM STATEMENT */}
            <section id="problem" className="border-t border-[#e5e3df] py-24">
              <FadeIn>
                <SectionLabel>02 / The Problem</SectionLabel>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                  Problem Statement
                </h2>
              </FadeIn>

              <FadeIn delay={100} className="mt-10">
                <blockquote className="border-l-4 border-[#7C3AED] pl-6">
                  <p className="text-2xl italic leading-snug text-[#7C3AED] sm:text-3xl">
                    "How can Africans move past the aftermath of colonialism and design governance
                    systems that work for everyone inside them?"
                  </p>
                </blockquote>
              </FadeIn>

              <FadeIn delay={150} className="mt-10 max-w-[680px] space-y-5 text-lg leading-[1.75] text-[#1A1A1A]">
                <p>
                  Nigeria's democratic institutions are failing — not because of bad leaders alone,
                  but because the infrastructure connecting citizens to governance was never built.
                  Inherited from a colonial era designed for extraction, not participation, this gap
                  has persisted across administrations, parties, and decades. The problem is
                  structural and systemic. So is our solution.
                </p>
                <p>
                  Growing up in Warri, Delta State — the oil capital of Nigeria, yet one of its most
                  underdeveloped regions — I saw firsthand how the distance between a local
                  community's needs and a federal policy office isn't just miles. It's a complete
                  absence of functional infrastructure.
                </p>
              </FadeIn>
            </section>

            {/* SECTION 3: SYSTEMS PROBLEM */}
            <section id="systems-problem" className="border-t border-[#e5e3df] py-24">
              <FadeIn>
                <SectionLabel>03 / The Systems Problem</SectionLabel>
                <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                  A democracy that functions at the top — and is inaudible at the bottom.
                </h2>
              </FadeIn>

              <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    num: '01',
                    title: 'The Architecture Problem',
                    body: "Nigeria's governance framework was inherited from a colonial administration designed for extraction and top-down control — not participation. Over 80 years since independence, the underlying architecture remains largely unchanged. No standardized real-time citizen communication mechanism. No official channel for reporting public service failures. No public database tracking government performance against citizen needs.",
                  },
                  {
                    num: '02',
                    title: 'The Citizen Problem',
                    body: 'Young Nigerians organize online, protest on streets, and share evidence of governance failure across social media. But none of that energy feeds back into the institutions responsible for change. It evaporates. The frustration accumulates. The cycle repeats.',
                  },
                  {
                    num: '03',
                    title: 'The Officials Problem',
                    body: "Government officials operate within inherited frameworks they were born into — never trained to interrogate or improve them. This isn't an indictment of individuals. It's an indictment of systems we haven't invested in.",
                  },
                ].map((card, i) => (
                  <FadeIn key={i} delay={i * 100}>
                    <div className="flex h-full flex-col rounded-2xl bg-[#0F0F0F] p-7">
                      <span className="font-mono text-sm font-bold text-[#7C3AED]">{card.num}</span>
                      <h3 className="mt-4 text-lg font-bold text-white">{card.title}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">{card.body}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </section>

            {/* SECTION 4: THE INNOVATION */}
            <section id="innovation" className="border-t border-[#e5e3df] py-24">
              <FadeIn>
                <SectionLabel>04 / The Innovation</SectionLabel>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                  The layer that was never built.
                </h2>
              </FadeIn>

              <FadeIn delay={100} className="mt-8 max-w-[680px] space-y-5 text-lg leading-[1.75] text-[#1A1A1A]">
                <p>
                  Tarié Governance OS is building the first locally-designed unified governance
                  operating system — a Governance Intelligence layer for government agencies and
                  officials, and a Governance Participation layer for citizens.
                </p>
                <p>
                  Our Citizen Engagement Platform gives every Nigerian — regardless of literacy
                  level, geography, or income — a direct, structured channel to report issues,
                  propose development projects for their communities, track government
                  accountability, and contribute their voices to the decisions that shape their lives.
                </p>
              </FadeIn>

              <FadeIn delay={150} className="mt-12">
                <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto_1fr]">
                  <div className="rounded-2xl border border-[#7C3AED]/30 bg-[#7C3AED]/5 p-6">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#7C3AED]">
                      Citizen Layer
                    </p>
                    <ul className="mt-5 space-y-3">
                      {[
                        'Report public service failures',
                        'Propose community development projects',
                        'Vote on community priorities',
                        'Track government response in real time',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#1A1A1A]">
                          <span className="mt-1 inline-block size-1.5 shrink-0 rounded-full bg-[#7C3AED]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2 sm:flex-row">
                      <div className="h-px w-8 bg-[#7C3AED] sm:h-8 sm:w-px" />
                      <div className="flex size-10 items-center justify-center rounded-full border-2 border-[#7C3AED] bg-white">
                        <ArrowRight className="size-4 text-[#7C3AED] sm:rotate-0 rotate-90" />
                      </div>
                      <div className="h-px w-8 bg-[#7C3AED] sm:h-8 sm:w-px" />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#e5e3df] bg-white p-6 shadow-sm">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#888]">
                      Government Intelligence Layer
                    </p>
                    <ul className="mt-5 space-y-3">
                      {[
                        'Real-time civic signal across all LGAs',
                        'Discrepancy detection on projects',
                        'AI-powered issue categorization',
                        'Cross-district performance benchmarking',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#1A1A1A]">
                          <span className="mt-1 inline-block size-1.5 shrink-0 rounded-full bg-[#888]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            </section>

            {/* SECTION 5: THE BET */}
            <section id="the-bet" className="border-t border-[#e5e3df] py-24">
              <FadeIn>
                <div className="rounded-3xl bg-[#0A0A0A] px-8 py-16 text-center sm:px-14 sm:py-20">
                  <SectionLabel>05 / The Bet</SectionLabel>
                  <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                    Governance is infrastructure. And infrastructure can be rebuilt.
                  </h2>
                  <div className="mx-auto mt-8 max-w-[600px] space-y-5 text-base leading-[1.75] text-white/70">
                    <p>
                      In 5–10 years, the data Tarié generates compounds into something unprecedented:
                      an empirical foundation for reimagining governance — designed by Africans, for
                      Africans, backed by evidence rather than ideology.
                    </p>
                    <p>
                      Our impact will be measured not just in downloads or active users, but in the
                      quality of civic signal generated: how many citizens are reporting, what
                      categories of public failures are most prevalent, how quickly government
                      agencies respond, and how citizen trust shifts over time.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </section>

            {/* SECTION 6: WHAT WAS BUILT */}
            <section id="what-was-built" className="border-t border-[#e5e3df] py-24">
              <FadeIn>
                <SectionLabel>06 / What Was Built</SectionLabel>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                  End-to-end, from systems thinking to shipped prototype.
                </h2>
              </FadeIn>

              {/* Work stream tabs */}
              <div className="mt-12">
                <div className="flex flex-wrap gap-2 border-b border-[#e5e3df] pb-0">
                  {WORK_STREAMS.map((ws, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveTab(i)}
                      className={cn(
                        'relative pb-4 text-sm font-medium transition-colors',
                        activeTab === i
                          ? 'text-[#7C3AED] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#7C3AED]'
                          : 'text-[#888] hover:text-[#1A1A1A]',
                      )}
                    >
                      {ws.label}
                    </button>
                  ))}
                </div>

                <div className="mt-8 min-h-[80px]">
                  <p className="max-w-[640px] text-base leading-[1.75] text-[#1A1A1A]">
                    {WORK_STREAMS[activeTab].body}
                  </p>
                </div>
              </div>

              {/* Dashboard image gallery */}
              <FadeIn delay={100} className="mt-16">
                <p className="mb-4 font-mono text-xs uppercase tracking-[0.15em] text-[#888]">
                  Governance Intelligence Dashboard — Tarié, 2024
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {DASHBOARD_IMAGES.map((img, i) => (
                    <div
                      key={i}
                      className={cn(
                        'relative overflow-hidden rounded-xl border border-[#e5e3df] shadow-md',
                        i === 0 && 'sm:col-span-2',
                      )}
                    >
                      <div className={cn('relative w-full', i === 0 ? 'aspect-[16/8]' : 'aspect-[16/10]')}>
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes={i === 0 ? '100vw' : '50vw'}
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-4 py-3">
                        <p className="text-xs font-medium text-white/90">{img.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>

              {/* Design system placeholder */}
              <FadeIn delay={150} className="mt-8">
                <div className="rounded-2xl border border-dashed border-[#e5e3df] bg-white p-8 text-center">
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#888]">
                    [INSERT DESIGN SYSTEM DETAILS]
                  </p>
                  <p className="mt-2 text-sm text-[#aaa]">
                    Color system, type scale, and component library
                  </p>
                </div>
              </FadeIn>
            </section>

            {/* SECTION 7: ONGOING LEARNING */}
            <section id="ongoing-learning" className="border-t border-[#e5e3df] py-24">
              <FadeIn>
                <SectionLabel>07 / Ongoing Learning</SectionLabel>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                  We're building in new territory.
                </h2>
              </FadeIn>

              <FadeIn delay={100} className="mt-8 max-w-[680px] text-lg leading-[1.75] text-[#1A1A1A]">
                <p>
                  Tarié operates in an entirely new terrain. Market positioning continues to evolve —
                  acquisition will involve local channels: radio stations, billboards, social media
                  influencers, and community leaders. Communication, growth, and retention strategy
                  will be determined as real users engage with the product. What we know is the
                  problem. The market will teach us the rest.
                </p>
              </FadeIn>

              <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {STATUS_CARDS.map((card, i) => (
                  <FadeIn key={i} delay={i * 80}>
                    <div className="rounded-2xl border border-[#e5e3df] bg-white p-6 shadow-sm">
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full" style={{ backgroundColor: card.color }} />
                        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#888]">
                          {card.status}
                        </p>
                      </div>
                      <h3 className="mt-3 text-xl font-bold text-[#1A1A1A]">{card.title}</h3>
                      <p className="mt-1 text-sm text-[#666]">{card.subtitle}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </section>

            {/* CASE STUDY FOOTER */}
            <div className="border-t border-[#e5e3df] py-16">
              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <button
                  onClick={onBack}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#888] transition-colors hover:text-[#1A1A1A]"
                >
                  <ArrowLeft className="size-4" /> Back to Work
                </button>

                <div className="text-right">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#aaa]">
                    Next Case Study
                  </p>
                  <button className="mt-1 inline-flex items-center gap-2 text-base font-medium text-[#888] transition-colors hover:text-[#1A1A1A]">
                    Comms — Coming Soon
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </article>
  )
}
