'use client'

import Link from 'next/link'
import { ArrowRight, Info } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { GitHubIcon } from '@/components/site/brand'
import { Reveal, SectionHeader, Tag } from '@/components/site/primitives'
import { DogBreedChart, SentimentChart } from '@/components/projects/charts'
import { DogBreedDiagram, RagDiagram, SentimentDiagram } from '@/components/projects/diagrams'
import { projects, sections, ui, type Project } from '@/content/site'

function ProjectMeta({ project }: { project: Project }) {
  const { t } = useLocale()
  return (
    <dl className="grid gap-4 border-t border-border pt-5 text-sm sm:grid-cols-2">
      <div>
        <dt className="label-mono text-muted-foreground">{t(ui.category)}</dt>
        <dd className="mt-1 text-foreground">{t(project.category)}</dd>
      </div>
      <div>
        <dt className="label-mono text-muted-foreground">{t(ui.devType)}</dt>
        <dd className="mt-1 text-foreground">{t(project.devType)}</dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="label-mono text-muted-foreground">{t(ui.stack)}</dt>
        <dd className="mt-2 flex flex-wrap gap-1.5">
          {project.tech.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </dd>
      </div>
    </dl>
  )
}

function ProjectActions({ project }: { project: Project }) {
  const { t } = useLocale()
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link
        href={`/projects/${project.slug}`}
        className="group inline-flex h-10 items-center gap-2 bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        {t(ui.readCase)}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
      <a
        href={project.repo}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 items-center gap-2 border border-border px-4 text-sm text-foreground transition-colors hover:border-foreground"
      >
        <GitHubIcon />
        {t(ui.repository)}
      </a>
    </div>
  )
}

function ProjectTitle({ project }: { project: Project }) {
  const { t } = useLocale()
  return (
    <div>
      <span className="font-mono text-xs text-primary">{project.number}</span>
      <h3 className="display-tight mt-3 text-4xl font-medium leading-none text-foreground md:text-6xl">{project.title}</h3>
      <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{t(project.tagline)}</p>
    </div>
  )
}

export function Projects() {
  const { t } = useLocale()
  const [sentiment, rag, dog] = projects

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-16 py-14 md:py-20">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <SectionHeader id="projects-title" {...sections.projects} />
        <p className="mt-8 flex max-w-2xl items-start gap-2 text-xs leading-relaxed text-muted-foreground lg:ml-[25%]">
          <Info className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
          {t(ui.reportedNote)}
        </p>

        {/* P-01 — headline metric composition */}
        <Reveal className="mt-20">
          <article aria-labelledby="p-sentimentscope" className="grid gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-8 lg:col-span-5" id="p-sentimentscope">
              <ProjectTitle project={sentiment} />
              <div className="flex items-end gap-4 border-l-2 border-primary pl-5">
                <span className="display-tight font-mono text-6xl font-light leading-none text-foreground md:text-7xl">
                  76.52<span className="text-3xl text-muted-foreground">%</span>
                </span>
                <span className="pb-1 text-xs leading-snug text-muted-foreground">
                  {sentiment.metricLabel && t(sentiment.metricLabel)}
                  <br />
                  <span className="font-mono text-primary">{t(ui.reported)}</span>
                </span>
              </div>
              <ProjectMeta project={sentiment} />
              <ProjectActions project={sentiment} />
            </div>
            <div className="flex flex-col gap-4 lg:col-span-7">
              <SentimentChart />
              <SentimentDiagram />
            </div>
          </article>
        </Reveal>

        {/* P-02 — architecture-led composition */}
        <Reveal className="mt-28 border-t border-border pt-16">
          <article aria-labelledby="p-rag" className="grid gap-10 lg:grid-cols-12">
            <div className="lg:order-2 lg:col-span-4" id="p-rag">
              <div className="flex flex-col gap-8 lg:sticky lg:top-28">
                <ProjectTitle project={rag} />
                <p className="text-sm leading-relaxed text-muted-foreground">{t(rag.results)}</p>
                <ProjectMeta project={rag} />
                <ProjectActions project={rag} />
              </div>
            </div>
            <div className="lg:order-1 lg:col-span-8">
              <RagDiagram />
            </div>
          </article>
        </Reveal>

        {/* P-03 — comparison-led composition */}
        <Reveal className="mt-28 border-t border-border pt-16">
          <article aria-labelledby="p-dog" className="grid gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-8 lg:col-span-5" id="p-dog">
              <ProjectTitle project={dog} />
              <ProjectMeta project={dog} />
              <ProjectActions project={dog} />
            </div>
            <div className="flex flex-col gap-4 lg:col-span-7">
              <DogBreedChart />
              <DogBreedDiagram />
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
