import { useEffect, useState, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { Logo } from '../brand/Logo'
import { DEFAULT_COLORS, REVERSED_COLORS } from '../brand/logoSvg'
import { loadJSON, saveJSON } from '../storage'
import { ExportAllButton } from './ExportAll'

type Theme = 'light' | 'dark'
const THEME_KEY = 'social-campaign:theme'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = loadJSON<Theme | null>(THEME_KEY, null, (v) => v === 'light' || v === 'dark')
    return saved ?? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    saveJSON(THEME_KEY, theme)
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))] as const
}

export function Shell({ children }: { children: ReactNode }) {
  const [theme, toggle] = useTheme()
  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${isActive ? 'bg-ink text-bg' : 'text-muted hover:text-ink'}`
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 md:px-6">
          <NavLink to="/" className="flex items-center gap-2.5">
            <Logo variant="icon" colors={theme === 'dark' ? REVERSED_COLORS : DEFAULT_COLORS} className="h-9 w-9" />
            <span className="sr-only">Slow Winter campaign feed</span>
            <span className="hidden leading-tight sm:block" aria-hidden>
              <span className="block font-display text-lg font-semibold">Slow Winter</span>
              <span className="block text-xs text-muted">Qahwa &amp; Co. · Instagram campaign</span>
            </span>
          </NavLink>
          <nav aria-label="Main" className="ms-auto flex items-center gap-0.5 sm:gap-1">
            <NavLink to="/" end className={link}>
              Feed
            </NavLink>
            <NavLink to="/brief" className={link}>
              Brief
            </NavLink>
          </nav>
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid h-9 w-9 place-items-center rounded-full border border-line hover:border-ink/40"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden>
              {theme === 'dark' ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </>
              ) : (
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
              )}
            </svg>
          </button>
          <ExportAllButton />
        </div>
      </header>
      {children}
      <footer className="mt-16 border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-8 text-sm text-muted md:px-6">
          <p>Qahwa &amp; Co. is a fictional brand created for a portfolio case study.</p>
          <p>
            Campaign design by El haithem Said Berarma ·{' '}
            <a className="font-semibold text-ink underline-offset-4 hover:underline" href="https://elhaithemsaidberarma.github.io/qahwa-brand-identity/">
              Brand guidelines
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
