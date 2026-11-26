'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { GitHubIcon, LinkedInIcon } from '@/components/site/brand'
import { links, profile, ui } from '@/content/site'
import { HeroVisual } from './hero-visual'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const { t, locale } = useLocale()

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate scroll-mt-16 overflow-hidden portfolio-hero">
      <div
        className="blueprint-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_40%,black_20%,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <span className="label-mono text-muted-foreground">Portfolio · 2026</span>
          <span className="label-mono text-muted-foreground">{t(profile.location)} · IN → JP</span>
        </div>

        <div className="grid items-center gap-8 py-8 lg:grid-cols-12 lg:gap-10 lg:py-10 portfolio-hero-grid">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="label-mono flex items-center gap-3 text-primary"
            >
              <span className="h-px w-10 bg-primary" aria-hidden="true" />
              {t(profile.concept)}
            </motion.p>

            <h1 id="hero-title" className="mt-6">
              <span className="sr-only">Sachin Sharma — </span>
              {['SACHIN', 'SHARMA'].map((word, i) => (
                <span key={word} className="block overflow-hidden" aria-hidden="true">
                  <motion.span
                    className="display-tight block portfolio-hero-name font-semibold text-foreground"
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              {locale === 'ja' && (
                <span className="mt-3 block text-lg font-medium text-muted-foreground">{t(profile.name)}</span>
              )}
            </h1>

            <p className="mt-4 text-sm font-medium text-primary">
              {locale === 'ja' ? 'ものつくり大学 · 情報メカトロニクス学科 · 2028年3月卒業見込み' : 'Institute of Technologists · Information Mechatronics · March 2028'}
            </p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease }}
            >
              <p className="mt-5 max-w-2xl text-balance text-xl font-light leading-snug text-foreground md:text-[1.65rem]">
                {t(profile.headline)}
              </p>

              <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-muted-foreground" aria-label="Disciplines">
                {profile.disciplines.map((d, i) => (
                  <li key={d.en} className="flex items-center gap-3">
                    {i > 0 && <span className="text-line" aria-hidden="true">/</span>}
                    {t(d)}
                  </li>
                ))}
              </ul>

              <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">{t(profile.intro)}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/#projects"
                  className="group inline-flex h-10 shrink-0 items-center gap-2 bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {t(ui.ctaWork)}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/#journey"
                  className="group inline-flex h-10 shrink-0 items-center gap-2 border border-border px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
                >
                  {t(ui.ctaJourney)}
                  <ArrowDownRight className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                </Link>
                <span className="mx-1 hidden h-6 w-px bg-border sm:block" aria-hidden="true" />
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center gap-2 px-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <GitHubIcon /> GitHub
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center gap-2 px-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <LinkedInIcon /> LinkedIn
                </a>
              </div>
            </motion.div>
          </div>

          <motion.figure
            className="relative mx-auto w-full portfolio-hero-figure lg:col-span-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="relative aspect-square border border-border bg-background/40">
              <span className="absolute -left-px -top-px size-3 border-l border-t border-primary" aria-hidden="true" />
              <span className="absolute -right-px -top-px size-3 border-r border-t border-primary" aria-hidden="true" />
              <span className="absolute -bottom-px -left-px size-3 border-b border-l border-primary" aria-hidden="true" />
              <span className="absolute -bottom-px -right-px size-3 border-b border-r border-primary" aria-hidden="true" />
              <HeroVisual />
            </div>
            <figcaption className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <span>Fig. 00 — System map</span>
              <span>Mech → Ctrl → Data → AI</span>
            </figcaption>
          </motion.figure>
        </div>

        <ul className="grid border-y border-border sm:grid-cols-2 lg:grid-cols-4">
          {profile.highlights.map((h, i) => (
            <li
              key={h.label.en}
              className="flex flex-wrap items-baseline gap-2 border-border py-3 sm:px-5 sm:first:pl-0 sm:[&:not(:first-child)]:border-l"
            >
              <span className="label-mono text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1 text-sm text-foreground">{t(h.label)}</span>
              {h.value && <span className="font-mono text-sm text-primary">{h.value}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
