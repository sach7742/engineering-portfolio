'use client'

import Link from 'next/link'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { Reveal, SectionHeader, Tag } from '@/components/site/primitives'
import { credentials, profile, recruiterRoles, sections, ui } from '@/content/site'
import { cn } from '@/lib/utils'

export function RecruiterMode() {
  const { t } = useLocale()
  const [activeId, setActiveId] = useState(recruiterRoles[0].id)
  const role = recruiterRoles.find((r) => r.id === activeId) ?? recruiterRoles[0]
  const roleCredentials = role.credentials
    .map((id) => credentials.find((c) => c.id === id))
    .filter((c): c is (typeof credentials)[number] => Boolean(c))

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (index + dir + recruiterRoles.length) % recruiterRoles.length
    setActiveId(recruiterRoles[next].id)
    document.getElementById(`role-tab-${recruiterRoles[next].id}`)?.focus()
  }

  return (
    <section id="recruiter" aria-labelledby="recruiter-title" className="scroll-mt-16 py-14 md:py-20">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <SectionHeader id="recruiter-title" {...sections.recruiter} />

        <Reveal className="mt-8 overflow-hidden rounded-xl border border-border bg-card">
          <div
            role="tablist"
            aria-label={t(ui.selectRole)}
            aria-orientation="horizontal"
            className="grid grid-cols-2 border-b border-border sm:grid-cols-4"
          >
            {recruiterRoles.map((r, i) => {
              const selected = r.id === activeId
              return (
                <button
                  key={r.id}
                  id={`role-tab-${r.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="role-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(r.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    'group relative flex flex-col items-start gap-1 border-border p-3 text-left transition-colors md:p-4',
                    'border-r last:border-r-0',
                    selected ? 'bg-background' : 'hover:bg-secondary',
                  )}
                >
                  {selected && <span className="absolute inset-y-0 left-0 w-0.5 bg-primary" aria-hidden="true" />}
                  <span className={cn('font-mono text-[11px]', selected ? 'text-primary' : 'text-muted-foreground')}>
                    R—0{i + 1}
                  </span>
                  <span className={cn('text-sm font-medium tracking-tight md:text-base', selected ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground')}>
                    {t(r.title)}
                  </span>
                </button>
              )
            })}
          </div>

          <div id="role-panel" role="tabpanel" aria-labelledby={`role-tab-${role.id}`} className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="flex h-full flex-col"
              >
                <div className="border-b border-border p-5 md:p-6">
                  <p className="label-mono text-muted-foreground">{t(ui.focus)}</p>
                  <p className="mt-4 text-pretty text-base leading-relaxed text-foreground md:text-lg">
                    {t(role.summary)}
                  </p>
                </div>

                <div className="grid flex-1 md:grid-cols-2">
                  <div className="border-b border-border p-5 md:border-r md:p-6">
                    <p className="label-mono text-muted-foreground">{t(ui.keySkills)}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {role.skills.map((s) => (
                        <Tag key={s}>{s}</Tag>
                      ))}
                    </div>
                    <p className="label-mono mt-8 text-muted-foreground">{t(ui.languages)}</p>
                    <dl className="mt-3 flex gap-6">
                      {profile.languages.map((l) => (
                        <div key={l.value}>
                          <dt className="text-xs text-muted-foreground">{t(l.label)}</dt>
                          <dd className="font-mono text-sm text-foreground">{l.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="border-b border-border p-5 md:p-6">
                    <p className="label-mono text-muted-foreground">{t(ui.relevantWork)}</p>
                    <ul className="mt-4 divide-y divide-border">
                      {role.work.map((w) => (
                        <li key={w.href + w.label.en}>
                          <Link href={w.href} className="group flex items-start justify-between gap-4 py-3">
                            <span>
                              <span className="block text-sm font-medium text-foreground group-hover:text-primary">{t(w.label)}</span>
                              <span className="mt-0.5 block font-mono text-[11px] text-muted-foreground">{t(w.note)}</span>
                            </span>
                            <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-b border-border p-5 md:border-b-0 md:border-r md:p-6">
                    <p className="label-mono text-muted-foreground">{t(ui.education)}</p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground">
                      {role.education.map((e) => (
                        <li key={e.en}>{t(e)}</li>
                      ))}
                    </ul>
                    <p className="label-mono mt-6 text-muted-foreground">{t(sections.experience.label)}</p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground">
                      {role.experience.map((e) => (
                        <li key={e.en}>{t(e)}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 md:p-6">
                    <p className="label-mono text-muted-foreground">{t(ui.relevantCredentials)}</p>
                    <ul className="mt-3 space-y-3">
                      {roleCredentials.map((c) => (
                        <li key={c.id} className="border-l border-primary/60 pl-3">
                          <span className="block text-sm text-foreground">{t(c.title)}</span>
                          <span className="block font-mono text-[11px] text-muted-foreground">{t(c.issuer)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
