'use client'

import { useLocale } from '@/components/providers/locale-provider'
import { Reveal, SectionHeader } from '@/components/site/primitives'
import { currentRole, previousInternships, sections, ui } from '@/content/site'

export function Experience() {
  const { t, locale } = useLocale()
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-16 bg-secondary/40 py-14 md:py-20">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <SectionHeader id="experience-title" {...sections.experience} />

        <Reveal className="mt-16">
          <article className="grid border border-border bg-card lg:grid-cols-12">
            <div className="border-b border-border p-6 md:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-primary">
                <span className="anim-pulse size-1.5 bg-primary" aria-hidden="true" />
                {t(ui.current)}
              </span>
              <h3 className="mt-6 text-2xl font-medium leading-snug text-foreground md:text-3xl" lang="ja">
                {currentRole.company}
              </h3>
              {locale === 'en' && <p className="mt-1 text-sm text-muted-foreground">{currentRole.companyEn}</p>}
              <p className="mt-6 text-lg text-foreground">{t(currentRole.role)}</p>
              <p className="mt-1 font-mono text-sm text-muted-foreground">{t(currentRole.period)}</p>
            </div>
            <div className="grid sm:grid-cols-3 lg:col-span-7">
              {currentRole.groups.map((g, i) => (
                <div key={g.title.en} className="border-b border-border p-6 last:border-b-0 sm:border-b-0 sm:[&:not(:last-child)]:border-r md:p-8">
                  <p className="font-mono text-[11px] text-muted-foreground">0{i + 1}</p>
                  <p className="mt-2 text-sm font-medium text-foreground">{t(g.title)}</p>
                  <ul className="mt-4 space-y-2">
                    {g.items.map((item) => (
                      <li key={item.en} className="flex gap-2 text-sm leading-snug text-muted-foreground">
                        <span className="mt-2 h-px w-2 shrink-0 bg-primary" aria-hidden="true" />
                        {t(item)}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        </Reveal>

        <Reveal className="mt-8">
          <h3 className="text-xl font-medium">{locale === 'ja' ? '研修資料制作の流れ' : 'From technical research to training material'}</h3>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {en:'Research tools and workflows',ja:'ツール・業務フローの調査'},
              {en:'Structure learning objectives and examples',ja:'学習目標・操作例の設計'},
              {en:'Create slides and explanatory diagrams',ja:'スライド・解説図の制作'},
              {en:'Revise after review and support training',ja:'レビュー後の修正・研修支援'},
            ].map((step,i)=><li key={step.en} className="border border-border bg-card p-5"><p className="font-mono text-xs text-primary">0{i+1}</p><p className="mt-2 text-sm font-medium">{t(step)}</p></li>)}
          </ol>
          <p className="mt-4 text-sm text-muted-foreground">{locale === 'ja' ? '公開可能な成果は技術記事をご覧ください。社内研修資料そのものは掲載していません。' : 'Public technical articles demonstrate communication skills; internal training materials are not reproduced here.'}</p>
          <a href="#publications" className="mt-3 inline-block text-sm text-primary underline">{locale === 'ja' ? '技術記事を見る' : 'Explore published technical writing'}</a>
        </Reveal>

        <Reveal className="mt-14" delay={0.05}>
          <p className="label-mono text-muted-foreground">{t(ui.previous)}</p>
          <ul className="mt-5 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {previousInternships.map((p) => (
              <li key={p.org.en} className="flex flex-col justify-between gap-6 border-b border-r border-border bg-background p-6">
                <div>
                  <p className="text-base font-medium leading-snug text-foreground">{t(p.org)}</p>
                  <p className="mt-1 font-mono text-[11px] text-muted-foreground">{t(p.type)}</p>
                </div>
                <p className="text-xs text-muted-foreground">{p.details ? t(p.details) : t(ui.detailsTBA)}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
