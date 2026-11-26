import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif, Noto_Sans_JP } from 'next/font/google'
import { cookies } from 'next/headers'
import { Providers } from '@/components/providers'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import type { Locale } from '@/content/site'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-instrument-serif',
})
const notoJp = Noto_Sans_JP({
  weight: ['400', '500', '700'],
  variable: '--font-noto-jp',
  preload: false,
})

export const metadata: Metadata = {
  title: {
    default: 'Sachin Sharma — Engineering Beyond Boundaries',
    template: '%s — Sachin Sharma',
  },
  description:
    'Portfolio of Sachin Sharma, a multidisciplinary engineering student in Japan working across AI & machine learning, robotics, software engineering and digital transformation.',
  keywords: [
    'Sachin Sharma',
    'AI',
    'Machine Learning',
    'Robotics',
    'Software Engineering',
    'Digital Transformation',
    'MEXT Scholar',
    'Japan',
    'ポートフォリオ',
  ],
  authors: [{ name: 'Sachin Sharma', url: 'https://github.com/sach7742' }],
  openGraph: {
    type: 'website',
    title: 'Sachin Sharma — Engineering Beyond Boundaries',
    description: 'From physical machines to intelligent systems. AI & ML · Robotics · Software · DX.',
    locale: 'en_US',
    alternateLocale: ['ja_JP'],
  },
  twitter: {
    card: 'summary',
    title: 'Sachin Sharma — Engineering Beyond Boundaries',
    description: 'From physical machines to intelligent systems.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F3EE' },
    { media: '(prefers-color-scheme: dark)', color: '#111110' },
  ],
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies()
  const locale: Locale = cookieStore.get('locale')?.value === 'ja' ? 'ja' : 'en'

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${notoJp.variable}`}
    >
      <body className="antialiased">
        <Providers initialLocale={locale}>
          <SiteHeader />
          {children}
          <SiteFooter />
        </Providers>
      </body>
    </html>
  )
}
