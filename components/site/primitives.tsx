'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { ui, type L } from '@/content/site'
import { cn } from '@/lib/utils'

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeader({
  index,
  label,
  title,
  intro,
  align = 'split',
  id,
}: {
  index: string
  label: L
  title: L
  intro?: L
  align?: 'split' | 'stack'
  id?: string
}) {
  const { t } = useLocale()
  return (
    <header
      className={cn(
        'grid gap-5 border-t border-border pt-5 lg:gap-8',
        align === 'split' ? 'lg:grid-cols-12' : 'max-w-4xl',
      )}
    >
      <div className={cn('flex items-baseline gap-3', align === 'split' && 'lg:col-span-3 lg:flex-col lg:gap-1.5')}>
        <span className="label-mono text-primary">{index}</span>
        <span className="text-sm text-muted-foreground">{t(label)}</span>
      </div>
      <div className={cn(align === 'split' && 'lg:col-span-9')}>
        <h2
          id={id}
          className="display-serif text-balance text-[clamp(2.25rem,3.5vw,3.1rem)] leading-[1.04] text-foreground"
        >
          {t(title)}
        </h2>
        {intro && (
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-[1.0625rem]">
            {t(intro)}
          </p>
        )}
      </div>
    </header>
  )
}

export function Tag({ children, tone = 'default' }: { children: React.ReactNode; tone?: 'default' | 'accent' | 'dashed' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none',
        tone === 'default' && 'border-border bg-card/60 text-foreground',
        tone === 'accent' && 'border-primary/40 bg-primary-soft text-primary',
        tone === 'dashed' && 'border-dashed border-line text-muted-foreground',
      )}
    >
      {children}
    </span>
  )
}

export function MediaPlaceholder({
  label,
  meta,
  className,
  children,
}: {
  label: string
  meta?: string
  className?: string
  children?: React.ReactNode
}) {
  const { t } = useLocale()
  return (
    <div
      className={cn(
        'relative flex flex-col items-center justify-center overflow-hidden rounded-sm border border-border bg-secondary text-center',
        className,
      )}
    >
      <svg className="pointer-events-none absolute inset-0 size-full text-border" aria-hidden="true">
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 6" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 6" />
      </svg>
      <div className="relative flex flex-col items-center gap-2.5 bg-secondary/95 px-5 py-4">
        {children}
        <span className="label-mono text-primary">{t(ui.placeholder)}</span>
        <span className="max-w-xs text-sm text-foreground">{label}</span>
        {meta && <span className="font-mono text-[11px] text-muted-foreground">{meta}</span>}
      </div>
    </div>
  )
}

export function Modal({
  open,
  onClose,
  label,
  children,
  className,
}: {
  open: boolean
  onClose: () => void
  label: string
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const { t } = useLocale()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className={cn(
        'm-auto max-h-[90vh] w-[min(92vw,72rem)] border border-border bg-card p-0 text-foreground shadow-2xl',
        className,
      )}
    >
      {open && (
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 z-10 inline-flex size-9 items-center justify-center border border-border bg-background/80 text-foreground backdrop-blur hover:border-primary hover:text-primary"
          >
            <X className="size-4" aria-hidden="true" />
            <span className="sr-only">{t(ui.close)}</span>
          </button>
          {children}
        </div>
      )}
    </dialog>
  )
}

export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}
