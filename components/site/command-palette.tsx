'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useTheme } from 'next-themes'
import { ArrowUpRight, CornerDownLeft, FileText, Hash, Languages, Moon, Printer, Search } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { extraSections, links, navItems, projects, ui } from '@/content/site'
import { cn } from '@/lib/utils'

type Item = {
  id: string
  group: string
  label: string
  hint?: string
  icon: React.ComponentType<{ className?: string }>
  run: () => void
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter()
  const { t, toggleLocale } = useLocale()
  const { resolvedTheme, setTheme } = useTheme()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      setQuery('')
      setActiveIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
    if (!open && d.open) d.close()
  }, [open])

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => {
      onClose()
      router.push(href)
    }
    const external = (href: string) => () => {
      onClose()
      window.open(href, '_blank', 'noopener,noreferrer')
    }
    return [
      ...[...navItems, ...extraSections].map((s) => ({
        id: `s-${s.id}`,
        group: t(ui.groupSections),
        label: t(s.label),
        hint: `#${s.id}`,
        icon: Hash,
        run: go(`/#${s.id}`),
      })),
      ...projects.map((p) => ({
        id: `p-${p.slug}`,
        group: t(ui.groupProjects),
        label: p.title,
        hint: p.number,
        icon: FileText,
        run: go(`/projects/${p.slug}`),
      })),
      {
        id: 'a-theme',
        group: t(ui.groupActions),
        label: t(ui.toggleTheme),
        icon: Moon,
        run: () => {
          setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
          onClose()
        },
      },
      {
        id: 'a-lang',
        group: t(ui.groupActions),
        label: t(ui.switchLanguage),
        icon: Languages,
        run: () => {
          toggleLocale()
          onClose()
        },
      },
      {
        id: 'a-print',
        group: t(ui.groupActions),
        label: t(ui.print),
        icon: Printer,
        run: () => {
          onClose()
          setTimeout(() => window.print(), 100)
        },
      },
      { id: 'l-gh', group: t(ui.groupLinks), label: 'GitHub', hint: 'sach7742', icon: ArrowUpRight, run: external(links.github) },
      { id: 'l-li', group: t(ui.groupLinks), label: 'LinkedIn', hint: 'sach127', icon: ArrowUpRight, run: external(links.linkedin) },
      { id: 'l-em', group: t(ui.groupLinks), label: 'Emdustrial', hint: 'DX', icon: ArrowUpRight, run: external(links.publications) },
    ]
  }, [t, onClose, router, setTheme, resolvedTheme, toggleLocale])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((i) => `${i.label} ${i.hint ?? ''} ${i.group}`.toLowerCase().includes(q))
  }, [items, query])

  const groups = useMemo(() => {
    const map = new Map<string, Item[]>()
    filtered.forEach((i) => map.set(i.group, [...(map.get(i.group) ?? []), i]))
    return [...map.entries()]
  }, [filtered])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      if (e.nativeEvent.isComposing || e.keyCode === 229) return
      e.preventDefault()
      filtered[activeIndex]?.run()
    }
  }

  const activeId = filtered[activeIndex]?.id

  useEffect(() => {
    if (!activeId) return
    document.getElementById(`cmd-${activeId}`)?.scrollIntoView({ block: 'nearest' })
  }, [activeId])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={t(ui.search)}
      className="no-print mx-auto mt-[12vh] w-[min(92vw,40rem)] border border-border bg-card p-0 text-foreground shadow-2xl"
    >
      <div className="flex items-center gap-3 border-b border-border px-4">
        <Search className="size-4 text-muted-foreground" aria-hidden="true" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActiveIndex(0)
          }}
          onKeyDown={onKeyDown}
          placeholder={t(ui.searchPlaceholder)}
          role="combobox"
          aria-expanded="true"
          aria-controls="cmd-list"
          aria-activedescendant={activeId ? `cmd-${activeId}` : undefined}
          aria-label={t(ui.search)}
          className="h-14 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground focus-visible:outline-none"
        />
        <kbd className="border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">ESC</kbd>
      </div>
      <div id="cmd-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
        {filtered.length === 0 && <p className="px-3 py-8 text-center text-sm text-muted-foreground">{t(ui.noResults)}</p>}
        {groups.map(([group, groupItems]) => (
          <div key={group} role="group" aria-label={group} className="mb-2">
            <p className="label-mono px-3 pb-1 pt-2 text-muted-foreground">{group}</p>
            {groupItems.map((item) => {
              const index = filtered.indexOf(item)
              const isActive = index === activeIndex
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  id={`cmd-${item.id}`}
                  role="option"
                  aria-selected={isActive}
                  onMouseMove={() => setActiveIndex(index)}
                  onClick={item.run}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 px-3 py-2.5 text-sm',
                    isActive ? 'bg-accent text-foreground' : 'text-muted-foreground',
                  )}
                >
                  <Icon className={cn('size-4', isActive && 'text-primary')} aria-hidden="true" />
                  <span className="flex-1">{item.label}</span>
                  {item.hint && <span className="font-mono text-[11px] text-muted-foreground">{item.hint}</span>}
                  {isActive && <CornerDownLeft className="size-3.5 text-muted-foreground" aria-hidden="true" />}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </dialog>
  )
}
