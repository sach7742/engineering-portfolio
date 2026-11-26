'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { navItems, ui } from '@/content/site'
import { cn } from '@/lib/utils'
import { Monogram } from './brand'
import { CommandPalette } from './command-palette'

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string>('home')
  useEffect(() => {
    if (!enabled) return
    const els = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [enabled])
  return active
}

export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale()
  return (
    <div role="group" aria-label={t(ui.switchLanguage)} className={cn('flex h-9 items-center border border-border', className)}>
      {(['en', 'ja'] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={locale === l}
          onClick={() => setLocale(l)}
          className={cn(
            'h-full px-2.5 font-mono text-[11px] transition-colors',
            locale === l ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {l === 'en' ? 'EN' : '日本語'}
        </button>
      ))}
    </div>
  )
}

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()
  const { t } = useLocale()
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="inline-flex size-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
    >
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
      <span className="sr-only">{t(ui.toggleTheme)}</span>
    </button>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const active = useActiveSection(isHome)
  const { t } = useLocale()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t(ui.skip)}
      </a>
      <header
        className={cn(
          'no-print fixed inset-x-0 top-0 z-50 transition-colors duration-300',
          scrolled || menuOpen
            ? 'border-b border-border bg-background/85 backdrop-blur-md'
            : 'border-b border-transparent bg-background',
        )}
      >
        <div className="mx-auto flex h-16 max-w-[90rem] items-center gap-3 px-5 md:px-8">
          <Link href="/#home" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <Monogram />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="text-sm font-medium tracking-tight">Sachin Sharma</span>
              <span className="mt-1 font-mono text-[10px] text-muted-foreground">ENG / AI / ROB</span>
            </span>
          </Link>

          <nav aria-label={t(ui.mainNav)} className="ml-auto hidden lg:block">
            <ul className="flex items-center">
              {navItems.filter((item) => ['journey', 'projects', 'experience', 'contact'].includes(item.id)).map((item) => {
                const isActive = isHome && active === item.id
                return (
                  <li key={item.id}>
                    <Link
                      href={`/#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative whitespace-nowrap px-2 py-2 text-xs transition-colors',
                        isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {t(item.label)}
                      {isActive && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-primary" aria-hidden="true" />}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex h-9 items-center gap-2 border border-border px-2.5 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              <Search className="size-4" aria-hidden="true" />
              <span className="sr-only md:not-sr-only md:text-xs">{t(ui.search)}</span>
              <kbd className="hidden font-mono text-[10px] text-muted-foreground md:inline">⌘K</kbd>
            </button>
            <LanguageSwitch className="hidden sm:flex" />
            <ThemeSwitch />
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="inline-flex size-9 items-center justify-center border border-border"
            >
              {menuOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
              <span className="sr-only">{menuOpen ? t(ui.closeMenu) : t(ui.openMenu)}</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label={t(ui.mainNav)}
            className="blueprint-grid h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background px-5 pb-10 pt-6"
          >
            <ol className="flex flex-col">
              {navItems.map((item, i) => (
                <li key={item.id} className="border-b border-border">
                  <Link
                    href={`/#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-4 py-4 text-2xl font-medium tracking-tight"
                  >
                    <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, '0')}</span>
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ol>
            <LanguageSwitch className="mt-8 w-fit sm:hidden" />
          </nav>
        )}
      </header>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  )
}
