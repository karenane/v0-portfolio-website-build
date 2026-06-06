'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

type Capability = {
  index: string
  title: string
  skills: string[]
  companies: string[]
}

const CAPABILITIES: Capability[] = [
  {
    index: 'S/001',
    title: 'Design Expertise',
    skills: [
      'Product Strategy',
      'Interaction Design',
      'Design Systems',
      'User Research',
      'Systems Thinking',
      '0→1 Product Building',
    ],
    companies: [
      'Punterclash',
      'Kuda',
      'Accerlhealth',
      'Binance',
      'Invygo',
      'Andela',
      'Comms',
      'Tarié',
    ],
  },
  {
    index: 'S/002',
    title: 'Strategy & Leadership',
    skills: [
      'Product Roadmapping',
      'Stakeholder Management',
      'Go-To-Market Strategy',
      'Civic Tech & Govtech',
      'Data-Informed Design',
      'Cross-functional Leadership',
    ],
    companies: [
      'Invygo',
      'Good Deeds Social Enterprise',
      'Comms',
      'Tarié',
    ],
  },
  {
    index: 'S/003',
    title: 'AI-Enabled Building',
    skills: [
      'Prototyping & deploying with AI tools',
      'Translating design to production with AI assistance',
      'Debugging and iterating on live products',
      'Prompt engineering for product workflows',
    ],
    companies: ['Tarié', 'Comms', 'Andela', 'Invygo'],
  },
]

function TagMarquee({ tags }: { tags: string[] }) {
  const doubled = [...tags, ...tags]
  return (
    <div className="relative mt-6 overflow-hidden">
      <div className="flex w-max animate-marquee gap-3">
        {doubled.map((tag, i) => (
          <span
            key={i}
            className="whitespace-nowrap rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export function CapabilitiesAccordion() {
  const [open, setOpen] = useState<string | null>('S/001')

  return (
    <div className="border-t border-border">
      {CAPABILITIES.map((cap) => {
        const isOpen = open === cap.index
        return (
          <div key={cap.index} className="border-b border-border">
            <button
              onClick={() => setOpen(isOpen ? null : cap.index)}
              className="flex w-full items-center gap-6 py-7 text-left lg:gap-12"
            >
              <span className="font-mono text-xs tracking-widest text-muted-foreground">
                {cap.index}
              </span>
              <span className="flex-1 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                {cap.title}
              </span>
              <Plus
                className={cn(
                  'size-5 shrink-0 text-muted-foreground transition-transform duration-300',
                  isOpen && 'rotate-45',
                )}
              />
            </button>

            <div
              className={cn(
                'grid transition-all duration-300 ease-out',
                isOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <div className="pb-8 lg:pl-[calc(3rem+1.5rem)]">
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {cap.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-base text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <TagMarquee tags={cap.companies} />
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
