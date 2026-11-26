'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useLocale } from '@/components/providers/locale-provider'
import { SectionHeader, Tag } from '@/components/site/primitives'
import { chapters, sections, statusLabels, type Chapter } from '@/content/site'
import { cn } from '@/lib/utils'

function StatusBadge({ status }: { status: Chapter['status'] }) {
  const { t } = useLocale()
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider',
        status === 'current' && 'text-primary',
        status === 'concluded' && 'text-muted-foreground',
        status === 'planned' && 'text-muted-foreground',
      )}
    >
      <span
        className={cn(
          'size-1.5',
          status === 'current' && 'anim-pulse bg-primary',
          status === 'concluded' && 'bg-muted-foreground',
          status === 'planned' && 'border border-dashed border-muted-foreground',
        )}
        aria-hidden="true"
      />
      {t(statusLabels[status])}
    </span>
  )
}

function ChapterBlock({ chapter, index }: { chapter: Chapter; index: number }) {
  const { t } = useLocale()
  const planned = chapter.status === 'planned'
  const layout = index % 3
  const photo = chapter.number === '02' ? { src: '/media/jasso-graduation.webp', en: 'Tokyo Japanese Language Education Center — March 2023', ja: '東京日本語教育センター 卒業式 — 2023年3月' } : chapter.number === '03' ? { src: '/media/kosen-graduation.webp', en: 'Oshima National College of Maritime Technology — March 2026', ja: '大島商船高等専門学校 卒業式 — 2026年3月' } : null

  return (
    <article
      id={`chapter-${chapter.number}`}
      data-chapter={chapter.number}
      aria-labelledby={`chapter-title-${chapter.number}`}
      className="relative scroll-mt-24 border-t border-border py-9 md:py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-15% 0px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={cn('grid gap-8 md:grid-cols-12', planned && 'opacity-95')}
      >
        <div className={cn('md:col-span-4', layout === 1 && 'md:order-2 md:col-start-9')}>
          <span
            className={cn(
              'display-tight block font-mono text-7xl font-light leading-none md:text-8xl',
              planned ? 'text-transparent [-webkit-text-stroke:1px_var(--line)]' : 'text-line',
            )}
            aria-hidden="true"
          >
            {chapter.number}
          </span>
          <div className="mt-6 flex flex-col gap-2">
            <span className="font-mono text-sm text-foreground">{chapter.period}</span>
            <span className="text-sm text-muted-foreground">{t(chapter.place)}</span>
            <StatusBadge status={chapter.status} />
          </div>
        </div>

        <div className={cn('md:col-span-8', layout === 1 && 'md:order-1 md:col-span-7', layout === 2 && 'md:col-span-7 md:col-start-6')}>
          <p className="label-mono text-primary">
            Chapter {chapter.number}
          </p>
          <h3
            id={`chapter-title-${chapter.number}`}
            className="display-tight mt-3 text-balance text-3xl font-medium leading-tight text-foreground md:text-5xl"
          >
            {t(chapter.title)}
          </h3>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {t(chapter.body)}
          </p>
          {photo && (
            <figure className="mt-6 max-w-md">
              <img src={photo.src} alt={t({ en: photo.en, ja: photo.ja })} loading="lazy" className="block w-full border border-border object-contain" style={{ maxHeight: 420, background: 'var(--secondary)' }} />
              <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">{t({ en: photo.en, ja: photo.ja })}</figcaption>
            </figure>
          )}
          {chapter.tags && (
            <ul className="mt-8 grid max-w-2xl grid-cols-2 border-l border-t border-border sm:grid-cols-4">
              {chapter.tags.map((tag, i) => (
                <li key={tag.en} className="border-b border-r border-border p-3">
                  <span className="block font-mono text-[10px] text-primary">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mt-1 block text-sm text-foreground">{t(tag)}</span>
                </li>
              ))}
            </ul>
          )}
          {planned && (
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <Tag tone="dashed">Future · {chapter.period}</Tag>
              <Tag tone="dashed">{t(statusLabels.planned)}</Tag>
            </div>
          )}
        </div>
      </motion.div>
    </article>
  )
}

export function Journey() {
  const { t } = useLocale()
  const containerRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(chapters[0].number)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start 60%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const els = containerRef.current?.querySelectorAll<HTMLElement>('[data-chapter]')
    if (!els) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.getAttribute('data-chapter') ?? '01'))
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="journey" aria-labelledby="journey-title" className="scroll-mt-16 bg-secondary/40 py-14 md:py-20">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <SectionHeader id="journey-title" {...sections.journey} />

        <div ref={containerRef} className="mt-9 grid gap-8 lg:grid-cols-12">
          <aside className="no-print hidden lg:col-span-3 lg:block" aria-label="Chapters">
            <div className="sticky top-28">
              <div className="relative pl-5">
                <span className="absolute left-0 top-0 h-full w-px bg-border" aria-hidden="true" />
                <motion.span
                  className="absolute left-0 top-0 h-full w-px origin-top bg-primary"
                  style={{ scaleY: progress }}
                  aria-hidden="true"
                />
                <ol className="space-y-3">
                  {chapters.map((c) => (
                    <li key={c.number}>
                      <a
                        href={`#chapter-${c.number}`}
                        aria-current={active === c.number ? 'step' : undefined}
                        className={cn(
                          'flex items-baseline gap-3 text-sm transition-colors',
                          active === c.number ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                        )}
                      >
                        <span className={cn('font-mono text-[11px]', active === c.number && 'text-primary')}>{c.number}</span>
                        <span>{t(c.title)}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
              <p className="mt-8 font-mono text-[11px] leading-relaxed text-muted-foreground">
                India → Tokyo → Yamaguchi → Saitama
              </p>
            </div>
          </aside>

          <div className="lg:col-span-9">
            {chapters.map((c, i) => (
              <ChapterBlock key={c.number} chapter={c} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
