'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { Modal, Reveal, SectionHeader, Tag } from '@/components/site/primitives'
import { robotics, sections, ui } from '@/content/site'

const LOOP = 'M 60 150 C 120 150, 150 60, 230 60 C 300 60, 340 90, 340 120 C 340 160, 280 170, 200 165 C 140 162, 100 150, 60 150'

function ExperimentVisual() {
  const { t } = useLocale()
  const reduce = useReducedMotion()
  return (
    <figure className="border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="label-mono text-muted-foreground">Fig. R-02 · {t(ui.experiment)}</span>
        <span className="font-mono text-[10px] text-primary">{t(ui.conceptual)}</span>
      </div>
      <svg viewBox="0 0 400 210" className="mt-4 w-full" role="img" aria-label={t(robotics.experiment)}>
        <defs>
          <pattern id="rgrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" className="fill-none stroke-border" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="400" height="210" fill="url(#rgrid)" />
        <path d={LOOP} className="fill-none stroke-line" strokeWidth="1" strokeDasharray="4 4" />
        <path d="M 60 150 C 120 150, 150 60, 230 60" className="fill-none stroke-primary" strokeWidth="1.5" />
        <circle cx="60" cy="150" r="14" className="fill-none stroke-primary" strokeDasharray="2 3" />
        <circle cx="60" cy="150" r="4" className="fill-primary" />
        <text x="48" y="182" className="fill-foreground font-mono" fontSize="10">START = END</text>
        <text x="236" y="50" className="fill-muted-foreground font-mono" fontSize="10">outbound →</text>
        <text x="200" y="190" className="fill-muted-foreground font-mono" fontSize="10">← return</text>
        <g>
          <rect x="-9" y="-6" width="18" height="12" className="fill-foreground" />
          <rect x="-9" y="-8" width="18" height="2" className="fill-primary" />
          <rect x="-9" y="6" width="18" height="2" className="fill-primary" />
          {!reduce ? (
            <animateMotion dur="8s" repeatCount="indefinite" rotate="auto" path={LOOP} />
          ) : null}
          {reduce && <animateTransform attributeName="transform" type="translate" from="60 150" to="60 150" dur="1s" fill="freeze" />}
        </g>
      </svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">{t(robotics.experiment)}</figcaption>
    </figure>
  )
}

export function Robotics() {
  const { t } = useLocale()
  const [viewer, setViewer] = useState<'photo' | null>(null)

  return (
    <section id="research" aria-labelledby="research-title" className="scroll-mt-16 bg-secondary/40 py-14 md:py-20">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <SectionHeader id="research-title" {...sections.research} />

        <div className="mt-10 mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <Reveal>
            <figure>
              <button type="button" onClick={() => setViewer('photo')} className="relative block w-full border border-border bg-card" aria-label={t(ui.viewFullscreen)}>
                <Image src="/media/crawler-prototype.webp" alt={t({en: 'Original wooden crawler robot prototype', ja: '木製クローラーロボットの実機'})} width={920} height={1182} className="w-full object-contain" style={{aspectRatio: '3 / 4', maxHeight: 480}} />
                <span className="absolute right-3 top-3 border border-border bg-background/90 p-2"><Maximize2 className="size-4" /></span>
              </button>
              <figcaption className="mt-3 text-sm text-muted-foreground">{t({en: 'Fig. R-01 — Original crawler robot prototype', ja: '図 R-01 — クローラーロボットの実機'})}</figcaption>
            </figure>
          </Reveal>
          <Reveal>
            <figure>
              <video controls playsInline preload="metadata" className="w-full border border-border bg-black" style={{aspectRatio: '3 / 4', maxHeight: 480, objectFit: 'contain'}} src="/media/crawler-experiment.mp4" />
              <figcaption className="mt-3 text-sm text-muted-foreground">{t({en: 'Vid. R-01 — Autonomous depart-and-return experiment', ja: '動画 R-01 — 自律走行・出発地点への帰還実験'})}</figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Overview + meta */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="label-mono text-primary">{t(ui.overview)}</p>
            <p className="mt-4 text-pretty text-xl font-light leading-relaxed text-foreground md:text-2xl">{t(robotics.overview)}</p>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
            <dl className="divide-y divide-border border-y border-border text-sm">
              {[
                [ui.period, t(robotics.period)],
                [ui.institution, t(robotics.institution)],
                [ui.area, t(robotics.area)],
              ].map(([label, value]) => (
                <div key={(label as { en: string }).en} className="grid grid-cols-[7rem_1fr] gap-3 py-3">
                  <dt className="label-mono pt-0.5 text-muted-foreground">{t(label as { en: string; ja: string })}</dt>
                  <dd className="text-foreground">{value as string}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[7rem_1fr] gap-3 py-3">
                <dt className="label-mono pt-0.5 text-muted-foreground">{t(ui.stack)}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {robotics.tech.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal className="mt-10 mx-auto max-w-2xl"><ExperimentVisual /></Reveal>

        {/* Architecture */}
        <Reveal className="mt-20">
          <p className="label-mono text-primary">{t(ui.techArchitecture)}</p>
          <ol className="mt-6 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {robotics.architecture.map((block, i) => (
              <li key={block.code} className="relative border-b border-r border-border bg-background p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-8 items-center justify-center border border-primary font-mono text-xs text-primary">{block.code}</span>
                  <span className="font-mono text-[10px] text-muted-foreground">L{i + 1}</span>
                </div>
                <p className="mt-8 text-lg font-medium text-foreground">{t(block.title)}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t(block.body)}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Process + contribution */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="label-mono text-primary">{t(ui.process)}</p>
            <ol className="relative mt-8 grid gap-6 sm:grid-cols-4">
              <span className="absolute left-0 right-0 top-[7px] hidden h-px bg-border sm:block" aria-hidden="true" />
              {robotics.process.map((step, i) => (
                <li key={step.title.en} className="relative flex gap-4 sm:flex-col sm:gap-3">
                  <span className="relative z-10 mt-0.5 size-3.5 shrink-0 border border-primary bg-background sm:mt-0" aria-hidden="true" />
                  <span>
                    <span className="block font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
                    <span className="block text-sm text-foreground">{t(step.title)}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
            <p className="label-mono text-primary">{t(ui.contribution)}</p>
            <p className="mt-4 border border-dashed border-line p-5 text-sm leading-relaxed text-muted-foreground">{t(robotics.contribution)}</p>
          </Reveal>
        </div>
      </div>

      <Modal open={viewer !== null} onClose={() => setViewer(null)} label={t(ui.originalPhoto)}>
        <Image src="/media/crawler-prototype.webp" alt={t(sections.research.title)} width={920} height={1182} className="mx-auto w-auto object-contain" style={{maxHeight: '75vh', maxWidth: '100%'}} />
      </Modal>
    </section>
  )
}
