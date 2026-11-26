'use client'

import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { links, ui } from '@/content/site'
import { GitHubIcon, LinkedInIcon, Monogram } from './brand'

export function SiteFooter() {
  const { t } = useLocale()
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-4">
          <Monogram className="size-7" />
          <div>
            <p className="text-sm">© 2026 Sachin Sharma</p>
            <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">{t(ui.footerNote)}</p>
          </div>
        </div>
        <div className="no-print flex items-center gap-2">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex size-9 items-center justify-center border border-border text-muted-foreground hover:text-foreground">
            <GitHubIcon />
            <span className="sr-only">GitHub</span>
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex size-9 items-center justify-center border border-border text-muted-foreground hover:text-foreground">
            <LinkedInIcon />
            <span className="sr-only">LinkedIn</span>
          </a>
          <Link href="/#home" className="inline-flex h-9 items-center gap-2 border border-border px-3 text-xs text-muted-foreground hover:text-foreground">
            <ArrowUp className="size-3.5" aria-hidden="true" />
            {t(ui.backToTop)}
          </Link>
        </div>
      </div>
    </footer>
  )
}
