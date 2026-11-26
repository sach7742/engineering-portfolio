'use client'

import { ArrowUpRight, FileText, Lock } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { GitHubIcon, LinkedInIcon } from '@/components/site/brand'
import { Reveal, SectionHeader } from '@/components/site/primitives'
import { documents, links, sections, ui } from '@/content/site'

export function Contact() {
  const { t } = useLocale()
  const channels = [
    { label: 'LinkedIn', handle: 'in/sach127', href: links.linkedin, icon: LinkedInIcon },
    { label: 'GitHub', handle: '@sach7742', href: links.github, icon: GitHubIcon },
  ]
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 py-14 md:py-20">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <SectionHeader id="contact-title" {...sections.contact} />

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ul className="divide-y divide-border border-y border-border">
              {channels.map(({ label, handle, href, icon: Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-6 py-8">
                    <Icon className="size-5 text-muted-foreground group-hover:text-primary" />
                    <span className="display-tight flex-1 text-3xl font-medium text-foreground transition-colors group-hover:text-primary md:text-5xl">
                      {label}
                    </span>
                    <span className="hidden font-mono text-sm text-muted-foreground sm:inline">{handle}</span>
                    <ArrowUpRight className="size-6 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              {t(ui.privacy)}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
            <p className="label-mono text-muted-foreground">{t(ui.documents)}</p>
            <ul className="mt-5 border-l border-t border-border">
              {documents.map((d) => (
                <li key={d.title.en} className="border-b border-r border-border">
                  {d.href ? (
                    <a href={d.href} download className="group flex items-center gap-4 p-4 hover:bg-secondary">
                      <FileText className="size-4 text-primary" aria-hidden="true" />
                      <span className="flex-1 text-sm text-foreground">{t(d.title)}</span>
                      <span className="font-mono text-[10px] text-muted-foreground">{d.format}</span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-4" aria-disabled="true">
                      <FileText className="size-4 text-muted-foreground" aria-hidden="true" />
                      <span className="flex-1 text-sm text-muted-foreground">{t(d.title)}</span>
                      <span className="border border-dashed border-line px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {t(ui.availableSoon)}
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
