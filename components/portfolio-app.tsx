'use client'

import { useState } from 'react'
import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'
import type { PageKey } from './nav-items'
import { HomePage } from './pages/home-page'
import { WorkPage } from './pages/work-page'
import { AboutPage } from './pages/about-page'
import { VenturesPage } from './pages/ventures-page'
import { SpeakingPage } from './pages/speaking-page'
import { WritingPage } from './pages/writing-page'
import { ContactPage } from './pages/contact-page'
import { CaseStudyPage } from './case-studies/case-study-page'

export function PortfolioApp() {
  const [page, setPage] = useState<PageKey>('home')
  const [caseSlug, setCaseSlug] = useState<string | null>(null)

  const scrollTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }

  const navigate = (next: PageKey) => {
    setCaseSlug(null)
    setPage(next)
    scrollTop()
  }

  const openCase = (slug: string) => {
    setCaseSlug(slug)
    scrollTop()
  }

  const closeCase = () => {
    setCaseSlug(null)
    scrollTop()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader current={page} onNavigate={navigate} />
      <main className="flex-1">
        {caseSlug ? (
          <CaseStudyPage slug={caseSlug} onBack={closeCase} />
        ) : (
          <>
            {page === 'home' && <HomePage onNavigate={navigate} />}
            {page === 'work' && <WorkPage onOpenCase={openCase} />}
            {page === 'about' && <AboutPage />}
            {page === 'ventures' && <VenturesPage />}
            {page === 'speaking' && <SpeakingPage />}
            {page === 'writing' && <WritingPage />}
            {page === 'contact' && <ContactPage />}
          </>
        )}
      </main>
      <SiteFooter onNavigate={navigate} />
    </div>
  )
}
