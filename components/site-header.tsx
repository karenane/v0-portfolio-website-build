'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { NAV_ITEMS, type PageKey } from './nav-items'
import { cn } from '@/lib/utils'

export function SiteHeader({
  current,
  onNavigate,
}: {
  current: PageKey
  onNavigate: (page: PageKey) => void
}) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <button
          onClick={() => onNavigate('home')}
          className="text-sm font-medium tracking-tight text-foreground transition-opacity hover:opacity-70"
        >
          Karen Iyakoregha
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={cn(
                'text-sm tracking-tight transition-colors',
                current === item.key
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle theme"
            onClick={() =>
              setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
            }
            className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent"
          >
            {mounted && resolvedTheme === 'dark' ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )}
          </button>
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex size-9 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          >
            <span className="text-lg leading-none">{menuOpen ? '×' : '≡'}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-border px-6 py-4 md:hidden">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => {
                onNavigate(item.key)
                setMenuOpen(false)
              }}
              className={cn(
                'py-2 text-left text-base tracking-tight transition-colors',
                current === item.key
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  )
}
