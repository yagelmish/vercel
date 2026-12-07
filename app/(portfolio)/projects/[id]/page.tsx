import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectDetail } from '@/components/project-detail'
import { getMediaUrl } from '@/lib/media'
import { projectCards } from '@/lib/portfolio-data'
import { buildMarkdownAlternates, buildProjectJsonLd } from '@/lib/site-config'
import { siteContent } from '@/lib/site-content'

type ProjectPageProps = {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  return projectCards.map((project) => ({ id: project.id }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params
  const project = projectCards.find((item) => item.id === id)
  if (!project) {
    return {}
  }

  const description = (project.pageDescription ?? project.description).en

  return {
    title: `${project.title.en} | ${siteContent.brand.ownerName.en}`,
    description,
    alternates: {
      canonical: `/projects/${project.id}`,
      types: buildMarkdownAlternates(`/projects/${project.id}.md`),
    },
    openGraph: {
      title: project.title.en,
      description,
      url: `/projects/${project.id}`,
      ...(project.image ? { images: [getMediaUrl(project.image)] } : {}),
    },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params
  const project = projectCards.find((item) => item.id === id)

  if (!project) {
    notFound()
  }

  const jsonLd = buildProjectJsonLd(project)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <ProjectDetail key={project.id} projectId={project.id} />
    </>
  )
}
