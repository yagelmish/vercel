import type { Metadata } from 'next'
import { ProjectsGrid } from '@/components/sections/projects-grid'
import { siteContent } from '@/lib/site-content'

export const metadata: Metadata = {
  title: `Projects | ${siteContent.brand.ownerName.en}`,
  description: siteContent.meta.description.en,
  alternates: {
    canonical: '/',
    types: {
      'text/markdown': '/projects.md',
    },
  },
}

export default function ProjectsPage() {
  return <ProjectsGrid />
}
