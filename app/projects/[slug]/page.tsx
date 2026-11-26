import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CaseStudy } from '@/components/projects/case-study'
import { projects } from '@/content/site'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}
  return {
    title: `${project.title} — Case Study`,
    description: project.tagline.en,
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!projects.some((p) => p.slug === slug)) notFound()
  return (
    <main id="main" tabIndex={-1}>
        <CaseStudy slug={slug} />
      </main>
  )
}
