import type { Metadata } from 'next'
import { resolveText, type Locale } from '@/lib/i18n'
import { getMediaUrl } from '@/lib/media'
import { projectCards, type Project, type SectionId } from '@/lib/portfolio-data'
import { siteContent } from '@/lib/site-content'

const DEFAULT_SITE_URL = 'https://yagelmish.vercel.app'

function normalizeSiteUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim().replace(/\/+$/, '')
  if (!trimmed) return DEFAULT_SITE_URL
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed
  }
  return `https://${trimmed}`
}

export const SITE_URL = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    DEFAULT_SITE_URL
)

export function getAbsoluteUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return normalizedPath === '/' ? SITE_URL : `${SITE_URL}${normalizedPath}`
}

export function parseLocaleParam(lang: string | null | undefined): Locale {
  return lang === 'he' ? 'he' : 'en'
}

export function getRouteForSection(section: SectionId): string {
  if (section === 'projects') return '/'
  if (section === 'overview') return '/overview'
  if (section === 'resume') return '/resume'
  return `/projects/${section}`
}

export function getSectionFromPathname(pathname: string): SectionId {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/'
  if (normalized === '/' || normalized === '/projects') return 'projects'
  if (normalized === '/overview') return 'overview'
  if (normalized === '/resume') return 'resume'
  if (normalized.startsWith('/projects/')) {
    const id = normalized.slice('/projects/'.length)
    if (projectCards.some((project) => project.id === id)) {
      return id
    }
  }
  return 'projects'
}

function getContactHref(id: string): string | undefined {
  return siteContent.resume.contactItems.find((item) => item.id === id)?.href
}

export function buildPortfolioJsonLd() {
  const emailHref = getContactHref('email')
  const linkedinHref = getContactHref('linkedin')
  const githubHref = getContactHref('github')
  const sameAs = [linkedinHref, githubHref].filter((href): href is string => Boolean(href))

  const skillKeywords = Array.from(
    new Set([
      ...siteContent.resume.skills.map((skill) => resolveText(skill, 'en')),
      ...projectCards.flatMap((project) =>
        project.tags.map((tag) => resolveText(tag, 'en'))
      ),
    ])
  )

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: siteContent.brand.ownerName.en,
        alternateName: siteContent.brand.ownerName.he,
        url: SITE_URL,
        ...(emailHref ? { email: emailHref } : {}),
        jobTitle: siteContent.overview.heading.en,
        description: siteContent.overview.bio.en,
        affiliation: {
          '@type': 'CollegeOrUniversity',
          name: 'Ariel University',
        },
        homeLocation: {
          '@type': 'Place',
          name: siteContent.overview.location.en,
        },
        ...(sameAs.length > 0 ? { sameAs } : {}),
        knowsAbout: skillKeywords,
        subjectOf: [
          {
            '@type': 'DigitalDocument',
            name: 'Yagel Mishalov Resume (PDF)',
            url: getAbsoluteUrl(resolveText(siteContent.resume.resumeUrl, 'en')),
            encodingFormat: 'application/pdf',
          },
          {
            '@type': 'DigitalDocument',
            name: 'LLMs Index (llms.txt)',
            url: getAbsoluteUrl('/llms.txt'),
            encodingFormat: 'text/markdown',
          },
          {
            '@type': 'DigitalDocument',
            name: 'Full Engineering Portfolio Dossier (llms-full.txt)',
            url: getAbsoluteUrl('/llms-full.txt'),
            encodingFormat: 'text/markdown',
          },
        ],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profile-page`,
        url: SITE_URL,
        name: siteContent.meta.title.en,
        description: siteContent.meta.description.en,
        inLanguage: ['en', 'he'],
        mainEntity: { '@id': `${SITE_URL}/#person` },
        hasPart: projectCards.map((project) => ({
          '@type': 'CreativeWork',
          '@id': `${getAbsoluteUrl(`/projects/${project.id}`)}#project`,
          name: project.title.en,
          description: (project.pageDescription ?? project.description).en,
          url: getAbsoluteUrl(`/projects/${project.id}`),
          ...(project.githubUrl ? { sameAs: project.githubUrl } : {}),
          keywords: project.tags.map((tag) => resolveText(tag, 'en')).join(', '),
          ...(project.image ? { image: getMediaUrl(project.image) } : {}),
          author: { '@id': `${SITE_URL}/#person` },
        })),
      },
    ],
  }
}

export function buildProjectJsonLd(project: Project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${getAbsoluteUrl(`/projects/${project.id}`)}#project`,
    name: project.title.en,
    alternateName: project.title.he,
    description: (project.pageDescription ?? project.description).en,
    url: getAbsoluteUrl(`/projects/${project.id}`),
    ...(project.githubUrl ? { sameAs: project.githubUrl } : {}),
    inLanguage: ['en', 'he'],
    keywords: project.tags.map((tag) => resolveText(tag, 'en')).join(', '),
    ...(project.image ? { image: getMediaUrl(project.image) } : {}),
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: siteContent.brand.ownerName.en,
      url: SITE_URL,
    },
    isPartOf: {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profile-page`,
      url: SITE_URL,
    },
  }
}

export function buildMarkdownAlternates(pageMarkdownPath?: string): NonNullable<Metadata['alternates']>['types'] {
  const links = [
    { url: '/llms.txt', title: 'LLMs Index (llms.txt)' },
    { url: '/llms-full.txt', title: 'Full Portfolio Dossier (llms-full.txt)' },
  ]
  if (pageMarkdownPath) {
    links.push({ url: pageMarkdownPath, title: 'Page Markdown' })
  }
  return {
    'text/markdown': links,
  }
}
