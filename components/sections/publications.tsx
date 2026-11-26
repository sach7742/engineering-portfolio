'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { Reveal, SectionHeader } from '@/components/site/primitives'
import { articles, links, publicationCategories, sections, ui } from '@/content/site'
import { cn } from '@/lib/utils'

export function Publications() {
  const { t, locale } = useLocale()
  const [filter, setFilter] = useState('all')
  const visible = filter === 'all' ? articles : articles.filter((a) => a.category === filter)

  return (
    <section id="publications" aria-labelledby="publications-title" className="scroll-mt-16 py-14 md:py-20">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <SectionHeader id="publications-title" {...sections.publications} />

        <Reveal className="mt-10">
          <p className="mb-5 text-sm text-muted-foreground">{locale === 'ja' ? '工場経営ニュース掲載の技術記事（抜粋）。学術論文ではなく、実務向けの技術解説です。' : 'Selected technical articles published by Factory Management News. Professional technical writing, not peer-reviewed research.'}</p>
          <div role="group" aria-label={t(ui.category)} className="flex flex-wrap gap-2">
            {[{ id: 'all', label: ui.all }, ...publicationCategories.filter(c => articles.some(a => a.category === c.id))].map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
                className={cn(
                  'h-9 border px-3 text-xs transition-colors',
                  filter === c.id ? 'border-foreground bg-foreground text-background' : 'border-border text-muted-foreground hover:border-foreground hover:text-foreground',
                )}
              >
                {t(c.label)}
              </button>
            ))}
          </div>

          {visible.length > 0 ? (
            <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((a) => (
                <li key={a.url} className="border border-border bg-card">
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col gap-4 p-6 hover:bg-secondary/40">
                    <div className="flex items-center justify-between gap-2"><span className="label-mono text-primary">{t(publicationCategories.find(c => c.id === a.category)?.label ?? ui.all)}</span><span className="font-mono text-xs text-muted-foreground">{a.date}</span></div>
                    <h3 className="text-xl font-medium leading-snug text-foreground group-hover:text-primary">{t(a.title)}</h3>
                    {a.excerpt && <p className="text-sm leading-relaxed text-muted-foreground">{t(a.excerpt)}</p>}
                    <span className="mt-auto flex items-center justify-between gap-2 text-sm text-primary">{locale === 'ja' ? '掲載記事を読む' : 'Read original article'}<ArrowUpRight className="size-4" aria-hidden="true" /></span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10 grid border border-dashed border-line md:grid-cols-12">
              <div className="p-6 md:col-span-8 md:p-10">
                <p className="label-mono text-primary">Emdustrial · DX</p>
                <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-foreground">{t(ui.articlesEmpty)}</p>
              </div>
              <div className="flex items-end border-t border-dashed border-line p-6 md:col-span-4 md:border-l md:border-t-0 md:p-10">
                <a
                  href={links.publications}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 w-full items-center justify-between gap-2 bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {t(ui.visitSource)}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        <a href={links.publications} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm text-primary">{t(ui.visitSource)}<ArrowUpRight className="size-4" /></a>
        </Reveal>
      </div>
    </section>
  )
}
