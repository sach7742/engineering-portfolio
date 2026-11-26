'use client'

import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from 'next-themes'
import type { Locale } from '@/content/site'
import { LocaleProvider } from './locale-provider'

export function Providers({
  initialLocale,
  children,
}: {
  initialLocale: Locale
  children: React.ReactNode
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
      <LocaleProvider initialLocale={initialLocale}>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LocaleProvider>
    </ThemeProvider>
  )
}
