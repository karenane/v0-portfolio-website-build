'use client'

import { NAV_ITEMS, type PageKey } from './nav-items'

export function SiteFooter({
  onNavigate,
}: {
  onNavigate: (page: PageKey) => void
}) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <button
          onClick={() => onNavigate('home')}
          className="text-left text-sm font-medium tracking-tight text-foreground transition-opacity hover:opacity-70"
        >
          Karen Iyakoregha
        </button>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex gap-6">
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href="mailto:hello@kareniyakoregha.com"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Email
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 pb-10 lg:px-10">
        <p className="text-xs text-muted-foreground">
          Designed and built by Karen Iyakoregha
        </p>
      </div>
    </footer>
  )
}
