'use client'

import { motion } from 'framer-motion'
import { ResearchPlan } from './research-plan'
import { AlertTriangle } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { Reveal, SectionHeader } from '@/components/site/primitives'
import { futureResearch, sections, ui } from '@/content/site'

const points = Array.from({ length: 14 }, (_, i) => {
  const x = 40 + i * 24
  const y = Math.round((200 - Math.sin(i / 4.2) * 70 - i * 3) * 100) / 100
  return { x, y, i }
})
const missing = new Set([5, 6, 10])
const delayed = new Set([8, 12])
const last = points[points.length - 1]

export function FutureResearch() {
  const { t } = useLocale()
  return (
    <section id="future-research" aria-labelledby="future-title" className="scroll-mt-16 py-14 md:py-20">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <SectionHeader id="future-title" {...sections.futureResearch} />

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="label-mono text-primary">{futureResearch.period} · {t(futureResearch.institution)}</p>
            <h3 className="mt-4 text-pretty text-2xl font-light leading-snug text-foreground md:text-3xl">
              {t(futureResearch.theme)}
            </h3>
            <p className="label-mono mt-10 text-muted-foreground">{t(ui.researchInterests)}</p>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {futureResearch.interests.map((item, i) => (
                <li key={item.en} className="flex items-baseline gap-4 py-3 text-sm text-foreground">
                  <span className="font-mono text-[11px] text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                  {t(item)}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <figure className="border border-dashed border-line bg-card p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="label-mono text-muted-foreground">Fig. F-01</span>
                <span className="font-mono text-[10px] text-primary">{t(ui.conceptual)}</span>
              </div>
              <svg viewBox="0 0 440 280" className="mt-4 w-full" role="img" aria-label={t(futureResearch.disclaimer)}>
                <defs>
                  <pattern id="fgrid" width="22" height="22" patternUnits="userSpaceOnUse">
                    <path d="M22 0H0V22" className="fill-none stroke-border" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="440" height="280" fill="url(#fgrid)" />
                <path
                  d={`M ${last.x} ${last.y} L 430 ${last.y - 70} L 430 ${last.y + 10} Z`}
                  className="fill-primary/10 stroke-none"
                />
                <motion.path
                  d={`M ${last.x} ${last.y} Q 400 ${last.y - 20}, 430 ${last.y - 30}`}
                  className="fill-none stroke-primary"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.6 }}
                />
                {points.map((p) =>
                  missing.has(p.i) ? (
                    <g key={p.i}>
                      <circle cx={p.x} cy={p.y} r="4" className="fill-none stroke-muted-foreground" strokeDasharray="1.5 1.5" />
                    </g>
                  ) : delayed.has(p.i) ? (
                    <g key={p.i}>
                      <line x1={p.x} y1={p.y} x2={p.x + 10} y2={p.y + 6} className="stroke-line" />
                      <rect x={p.x + 7} y={p.y + 3} width="6" height="6" className="fill-foreground/60" />
                      <circle cx={p.x} cy={p.y} r="2" className="fill-none stroke-line" />
                    </g>
                  ) : (
                    <circle key={p.i} cx={p.x} cy={p.y} r="3" className="fill-foreground" />
                  ),
                )}
                <g className="font-mono" fontSize="9">
                  <text x={points[5].x - 14} y={points[5].y - 14} className="fill-muted-foreground">missing</text>
                  <text x={points[8].x + 2} y={points[8].y + 24} className="fill-muted-foreground">delayed</text>
                  <text x="388" y={last.y - 44} className="fill-primary">t + Δt</text>
                </g>
              </svg>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-muted-foreground">
                <li className="flex items-center gap-2"><span className="size-2 rounded-full bg-foreground" aria-hidden="true" />observed</li>
                <li className="flex items-center gap-2"><span className="size-2 rounded-full border border-dashed border-muted-foreground" aria-hidden="true" />missing</li>
                <li className="flex items-center gap-2"><span className="size-2 bg-foreground/60" aria-hidden="true" />delayed</li>
                <li className="flex items-center gap-2"><span className="h-px w-4 border-t border-dashed border-primary" aria-hidden="true" />prediction</li>
              </ul>
              <figcaption className="mt-5 flex items-start gap-2 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                {t(futureResearch.disclaimer)}
              </figcaption>
            </figure>
          </Reveal>
        </div>
        <ResearchPlan />
      </div>
    </section>
  )
}
