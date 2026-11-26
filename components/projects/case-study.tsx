'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { GitHubIcon } from '@/components/site/brand'
import { Reveal, Tag } from '@/components/site/primitives'
import { projects, ui } from '@/content/site'
import { DogBreedChart, SentimentChart } from './charts'
import { ProjectDiagram } from './diagrams'
import { TechnicalDetails } from './technical-details'

export function CaseStudy({ slug }: { slug: string }) {
  const { t } = useLocale()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  const blocks = [
    { key: 'overview', label: ui.overview, body: project.overview },
    { key: 'problem', label: ui.problem, body: project.problem },
    { key: 'implementation', label: ui.implementation, body: project.implementation },
    { key: 'results', label: ui.results, body: project.results },
    { key: 'contribution', label: ui.contribution, body: project.contribution },
    { key: 'limitations', label: ui.limitations, body: project.limitations },
    ...(project.lessons ? [{ key: 'lessons', label: ui.lessons, body: project.lessons }] : []),
  ]

  return (
    <article className="pt-24 md:pt-28" aria-labelledby="case-title">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t(ui.backHome)}
        </Link>

        <header className="mt-10 grid gap-10 border-t border-border pt-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="label-mono text-primary">{project.number} · {t(project.category)}</p>
            <h1 id="case-title" className="display-tight mt-4 text-5xl font-semibold leading-none text-foreground md:text-8xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-xl font-light leading-relaxed text-muted-foreground md:text-2xl">
              {t(project.tagline)}
            </p>
          </div>
          <dl className="divide-y divide-border self-end border-y border-border text-sm lg:col-span-4">
            <div className="py-3">
              <dt className="label-mono text-muted-foreground">{t(ui.devType)}</dt>
              <dd className="mt-1 text-foreground">{t(project.devType)}</dd>
            </div>
            <div className="py-3">
              <dt className="label-mono text-muted-foreground">{t(ui.stack)}</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.tech.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </dd>
            </div>
            <div className="py-3">
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-foreground hover:text-primary">
                <GitHubIcon /> {t(ui.viewOnGitHub)}
              </a>
            </div>
          </dl>
        </header>

        <Reveal className="mt-14 grid gap-4 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <ProjectDiagram slug={project.slug} />
          </div>
          {project.slug === 'sentimentscope' && <SentimentChart />}
          {project.slug === 'dog-breed-classifier' && <DogBreedChart />}
        </Reveal>

        <TechnicalDetails key={slug} slug={slug} />

        <div className="mt-20 divide-y divide-border border-y border-border">
          {blocks.map((b, i) => (
            <Reveal key={b.key} className="grid gap-4 py-10 md:grid-cols-12">
              <h2 className="flex items-baseline gap-3 md:col-span-3">
                <span className="font-mono text-[11px] text-primary">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-sm font-medium text-foreground">{t(b.label)}</span>
              </h2>
              {b.body ? (
                <p className="max-w-3xl text-pretty text-lg leading-relaxed text-foreground md:col-span-9">{t(b.body)}</p>
              ) : (
                <p className="max-w-3xl border border-dashed border-line px-4 py-3 text-sm text-muted-foreground md:col-span-9">{t(ui.toBeAdded)}</p>
              )}
            </Reveal>
          ))}
        </div>

        <Link href={`/projects/${next.slug}`} className="group my-20 flex items-end justify-between gap-6 border border-border p-6 hover:border-primary md:p-10">
          <span>
            <span className="label-mono text-muted-foreground">{t(ui.nextProject)} · {next.number}</span>
            <span className="display-tight mt-3 block text-3xl font-medium text-foreground group-hover:text-primary md:text-5xl">{next.title}</span>
          </span>
          <ArrowRight className="size-6 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
