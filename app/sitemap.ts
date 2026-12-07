import type { MetadataRoute } from 'next'
import { projectCards } from '@/lib/portfolio-data'
import { getAbsoluteUrl } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: getAbsoluteUrl('/'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: getAbsoluteUrl('/overview'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: getAbsoluteUrl('/resume'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: getAbsoluteUrl('/projects'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: getAbsoluteUrl('/llms.txt'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: getAbsoluteUrl('/llms-full.txt'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: getAbsoluteUrl('/resume.pdf'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]

  const projectRoutes: MetadataRoute.Sitemap = projectCards.map((project) => ({
    url: getAbsoluteUrl(`/projects/${project.id}`),
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  return [...staticRoutes, ...projectRoutes]
}
