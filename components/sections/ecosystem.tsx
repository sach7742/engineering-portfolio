'use client'

import Link from 'next/link'
import { AcademicDepth } from './academic-depth'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { Reveal, SectionHeader, Tag } from '@/components/site/primitives'
import { disciplines, ecosystemLabels, sections } from '@/content/site'
import { cn } from '@/lib/utils'

const R = 38 // node orbit radius in % of the map
const nodes = disciplines.map((d, i) => {
  const angle = (i / disciplines.length) * Math.PI * 2 - Math.PI / 2
  return { ...d, x: Math.round((50 + Math.cos(angle) * R) * 100) / 100, y: Math.round((50 + Math.sin(angle) * R) * 100) / 100 }
})

export function Ecosystem() {
  const { t } = useLocale()
  const [activeId, setActiveId] = useState(disciplines[0].id)
  const active = nodes.find((n) => n.id === activeId) ?? nodes[0]

  return (
    <section id="ecosystem" aria-labelledby="ecosystem-title" className="scroll-mt-16 py-14 md:py-20">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <SectionHeader id="ecosystem-title" {...sections.ecosystem} />

        <div className="mt-16 grid items-start gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
              <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
                <circle cx="50" cy="50" r={R} className="fill-none stroke-border" strokeWidth="0.2" />
                <circle cx="50" cy="50" r={R + 8} className="fill-none stroke-border" strokeWidth="0.15" strokeDasharray="0.6 1.4" />
                <circle cx="50" cy="50" r="22" className="fill-none stroke-border" strokeWidth="0.15" strokeDasharray="0.6 1.4" />
                {nodes.map((n, i) => {
                  const next = nodes[(i + 1) % nodes.length]
                  return <line key={`ring-${n.id}`} x1={n.x} y1={n.y} x2={next.x} y2={next.y} className="stroke-border" strokeWidth="0.15" />
                })}
                {nodes.map((n) => (
                  <line
                    key={n.id}
                    x1="50"
                    y1="50"
                    x2={n.x}
                    y2={n.y}
                    className={cn('transition-all duration-500', n.id === activeId ? 'stroke-primary' : 'stroke-line')}
                    strokeWidth={n.id === activeId ? 0.4 : 0.2}
                    strokeDasharray={n.id === activeId ? undefined : '0.8 0.8'}
                  />
                ))}
                {[0, 90, 180, 270].map((a) => (
                  <line
                    key={a}
                  x1={(50 + Math.cos((a * Math.PI) / 180) * 47).toFixed(2)}
                  y1={(50 + Math.sin((a * Math.PI) / 180) * 47).toFixed(2)}
                  x2={(50 + Math.cos((a * Math.PI) / 180) * 49.5).toFixed(2)}
                  y2={(50 + Math.sin((a * Math.PI) / 180) * 49.5).toFixed(2)}
                    className="stroke-muted-foreground"
                    strokeWidth="0.2"
                  />
                ))}
              </svg>

              <div className="absolute left-1/2 top-1/2 flex size-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center border border-border bg-card p-2 text-center">
                <span className="font-mono text-[10px] text-primary">∑</span>
                <span className="mt-1 text-[11px] font-medium leading-tight text-foreground sm:text-xs">{t(ecosystemLabels.center)}</span>
              </div>

              <div role="group" aria-label={t(sections.ecosystem.label)}>
                {nodes.map((n, i) => {
                  const selected = n.id === activeId
                  return (
                    <button
                      key={n.id}
                      type="button"
                      aria-pressed={selected}
                      aria-controls="ecosystem-panel"
                      onClick={() => setActiveId(n.id)}
                      style={{ left: `${n.x}%`, top: `${n.y}%` }}
                      className={cn(
                        'absolute flex size-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center border text-center transition-all duration-300 sm:size-20',
                        selected
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-foreground hover:border-primary',
                      )}
                    >
                      <span className={cn('font-mono text-[9px]', selected ? 'text-primary-foreground/80' : 'text-muted-foreground')}>
                        0{i + 1}
                      </span>
                      <span className="font-mono text-[11px] font-medium sm:text-xs">{n.code}</span>
                      <span className="sr-only">{t(n.title)}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </Reveal>

          <div id="ecosystem-panel" aria-live="polite" className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.3 }}
                className="border-t border-border"
              >
                <div className="flex items-baseline justify-between gap-4 py-6">
                  <h3 className="display-tight text-balance text-3xl font-medium leading-tight text-foreground md:text-4xl">
                    {t(active.title)}
                  </h3>
                  <span className="font-mono text-xs text-primary">{active.code}</span>
                </div>
                <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">{t(active.summary)}</p>

                <dl className="mt-8 divide-y divide-border border-y border-border">
                  {(
                    [
                      ['applied', active.applied, 'accent'],
                      ['academic', active.academic, 'default'],
                      ['learning', active.learning, 'dashed'],
                    ] as const
                  ).map(([key, list, tone]) => (
                    <div key={key} className="grid gap-3 py-4 sm:grid-cols-[12rem_1fr]">
                      <dt className="label-mono pt-1 text-muted-foreground">{t(ecosystemLabels[key])}</dt>
                      <dd className="flex flex-wrap gap-1.5">
                        {list.length ? list.map((s) => <Tag key={s} tone={tone}>{s}</Tag>) : <span className="text-sm text-muted-foreground">{t(ecosystemLabels.none)}</span>}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div>
                    <p className="label-mono text-muted-foreground">{t(ecosystemLabels.projects)}</p>
                    <ul className="mt-3 space-y-2">
                      {active.projects.map((p) => (
                        <li key={p.href + p.label.en}>
                          <Link href={p.href} className="group inline-flex items-center gap-1.5 text-sm text-foreground hover:text-primary">
                            {t(p.label)}
                            <ArrowUpRight className="size-3.5 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="label-mono text-muted-foreground">{t(ecosystemLabels.experience)}</p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground">
                      {active.experience.map((e) => (
                        <li key={e.en} className="border-l border-border pl-3">{t(e)}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <AcademicDepth />
      </div>
    </section>
  )
}
