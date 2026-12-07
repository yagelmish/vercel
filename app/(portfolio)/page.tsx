import type { Metadata } from 'next'
import { ProjectsGrid } from '@/components/sections/projects-grid'
import { buildMarkdownAlternates } from '@/lib/site-config'
import { siteContent } from '@/lib/site-content'

export const metadata: Metadata = {
  title: siteContent.meta.title.en,
  description: siteContent.meta.description.en,
  alternates: {
    canonical: '/',
    types: buildMarkdownAlternates('/projects.md'),
  },
}

export default function HomePage() {
  return <ProjectsGrid />
}
