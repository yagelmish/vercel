import { resolveText, type Locale } from '@/lib/i18n'
import { getMediaUrl } from '@/lib/media'
import { projectCards, type ContentBlock, type Project } from '@/lib/portfolio-data'
import { getAbsoluteUrl } from '@/lib/site-config'
import { siteContent } from '@/lib/site-content'

const labels: Record<
  Locale,
  {
    demoVideo: string
    category: string
    technologies: string
    htmlUrl: string
    markdownUrl: string
    githubRepo: string
    hardwareFiles: string
    heroImage: string
    status: string
    location: string
    coreSkills: string
    keyResources: string
    fullDossier: string
    overview: string
    resumeContact: string
    resumePdf: string
    contactProfiles: string
    engineeringProjects: string
    highlights: string
    contactInfo: string
    tags: string
  }
> = {
  en: {
    demoVideo: 'Demo Video',
    category: 'Category',
    technologies: 'Technologies',
    htmlUrl: 'HTML URL',
    markdownUrl: 'Markdown URL',
    githubRepo: 'GitHub Repository',
    hardwareFiles: 'Hardware & PCB Files',
    heroImage: 'Hero Image',
    status: 'Status',
    location: 'Location',
    coreSkills: 'Core Skills',
    keyResources: 'Key Resources',
    fullDossier: 'Full Single-File Dossier (llms-full.txt)',
    overview: 'Overview',
    resumeContact: 'Resume & Contact',
    resumePdf: 'Resume PDF',
    contactProfiles: 'Contact & Profiles',
    engineeringProjects: 'Engineering Projects',
    highlights: 'Highlights',
    contactInfo: 'Contact Information',
    tags: 'Tags',
  },
  he: {
    demoVideo: 'וידאו הדגמה',
    category: 'קטגוריה',
    technologies: 'טכנולוגיות',
    htmlUrl: 'קישור HTML',
    markdownUrl: 'קישור Markdown',
    githubRepo: 'מאגר GitHub',
    hardwareFiles: 'קבצי חומרה ו-PCB',
    heroImage: 'תמונה ראשית',
    status: 'סטטוס',
    location: 'מיקום',
    coreSkills: 'כישורי ליבה',
    keyResources: 'משאבים מרכזיים',
    fullDossier: 'תיק מלא בקובץ אחד (llms-full.txt)',
    overview: 'סקירה כללית',
    resumeContact: 'קורות חיים ויצירת קשר',
    resumePdf: 'קורות חיים (PDF)',
    contactProfiles: 'יצירת קשר ופרופילים',
    engineeringProjects: 'פרויקטים הנדסיים',
    highlights: 'דגשים',
    contactInfo: 'פרטי התקשרות',
    tags: 'תגיות',
  },
}

function renderBlockMarkdown(block: ContentBlock, locale: Locale, projectTitle: string): string {
  const l = labels[locale]
  switch (block.type) {
    case 'text': {
      const parts: string[] = []
      if (block.title) {
        parts.push(`### ${resolveText(block.title, locale)}`)
      }
      parts.push(resolveText(block.content, locale))
      if (block.bullets && block.bullets.length > 0) {
        parts.push(
          block.bullets
            .map((bullet) => {
              const body = resolveText(bullet.text, locale)
              return bullet.title
                ? `- **${resolveText(bullet.title, locale)}**: ${body}`
                : `- ${body}`
            })
            .join('\n')
        )
      }
      return parts.join('\n\n')
    }

    case 'video': {
      const label = block.title ? resolveText(block.title, locale) : l.demoVideo
      return `### ${label}\n\n- [${label}](${getMediaUrl(block.url)})`
    }

    case 'image': {
      const heading = block.title ? `### ${resolveText(block.title, locale)}\n\n` : ''
      const alt = block.alt
        ? resolveText(block.alt, locale)
        : block.title
          ? resolveText(block.title, locale)
          : projectTitle
      return `${heading}![${alt}](${getMediaUrl(block.url)})`
    }

    case 'steps': {
      const heading = `### ${resolveText(block.title, locale)}`
      const items = block.steps
        .map(
          (step, index) =>
            `${index + 1}. **${resolveText(step.title, locale)}** — ${resolveText(step.description, locale)}`
        )
        .join('\n')
      return `${heading}\n\n${items}`
    }

    case 'code': {
      const parts: string[] = []
      if (block.title) {
        parts.push(`### ${resolveText(block.title, locale)}`)
      }
      if (block.description) {
        parts.push(`_${resolveText(block.description, locale)}_`)
      }
      parts.push(`\`\`\`${block.language}\n${block.code}\n\`\`\``)
      return parts.join('\n\n')
    }

    case 'specs': {
      const parts: string[] = [`### ${resolveText(block.title, locale)}`]
      if (block.description) {
        parts.push(resolveText(block.description, locale))
      }
      const rows = block.rows
        .map((row) => `- **${resolveText(row.label, locale)}**: ${resolveText(row.value, locale)}`)
        .join('\n')
      parts.push(rows)
      return parts.join('\n\n')
    }

    case 'features': {
      const heading = `### ${resolveText(block.title, locale)}`
      const items = block.features.map((feature) => `- ${resolveText(feature, locale)}`).join('\n')
      return `${heading}\n\n${items}`
    }
  }
}

function renderProjectDetailBody(project: Project, locale: Locale): string {
  const l = labels[locale]
  const title = resolveText(project.title, locale)
  const label = resolveText(project.label, locale)
  const status = resolveText(project.status.label, locale)
  const summary = resolveText(project.pageDescription ?? project.description, locale)
  const tags = project.tags.map((tag) => resolveText(tag, locale)).join(', ')

  const lines: string[] = [
    `# ${title}`,
    '',
    `> ${summary}`,
    '',
    `- **${l.category}**: ${project.category} (${label})`,
    `- **${l.status}**: ${status}`,
    `- **${l.technologies}**: ${tags}`,
    `- **${l.htmlUrl}**: ${getAbsoluteUrl(`/projects/${project.id}`)}`,
    `- **${l.markdownUrl}**: ${getAbsoluteUrl(`/projects/${project.id}.md`)}`,
    ...(project.githubUrl ? [`- **${l.githubRepo}**: ${project.githubUrl}`] : []),
    ...(project.hardwareUrl ? [`- **${l.hardwareFiles}**: ${project.hardwareUrl}`] : []),
  ]

  if (project.image) {
    lines.push(`- **${l.heroImage}**: ${getMediaUrl(project.image)}`)
  }

  for (const block of project.contentBlocks) {
    lines.push('', renderBlockMarkdown(block, locale, title))
  }

  return lines.join('\n')
}

export function generateLlmsTxt(locale: Locale = 'en'): string {
  const l = labels[locale]
  const owner = resolveText(siteContent.brand.ownerName, locale)
  const role = resolveText(siteContent.overview.heading, locale)
  const bio = resolveText(siteContent.overview.bio, locale)
  const status = resolveText(siteContent.overview.status, locale)
  const location = resolveText(siteContent.overview.location, locale)
  const skills = siteContent.resume.skills.map((skill) => resolveText(skill, locale)).join(', ')
  const resumeUrl = getAbsoluteUrl(resolveText(siteContent.resume.resumeUrl, locale))

  const contactLines = siteContent.resume.contactItems.map((item) => {
    const label = resolveText(item.label, locale)
    const value = resolveText(item.value, locale)
    return item.href ? `- ${label}: [${value}](${item.href})` : `- ${label}: ${value}`
  })

  const projectLines = projectCards.map((project) => {
    const title = resolveText(project.title, locale)
    const status = resolveText(project.status.label, locale)
    const description = resolveText(project.description, locale)
    const tags = project.tags.map((tag) => resolveText(tag, locale)).join(', ')
    const ghLink = project.githubUrl ? ` ([GitHub](${project.githubUrl}))` : ''
    return `- [${title}](${getAbsoluteUrl(`/projects/${project.id}.md`)}) ([HTML](${getAbsoluteUrl(`/projects/${project.id}`)}))${ghLink}: ${description} [${l.status}: ${status}; ${l.tags}: ${tags}]`
  })

  const altLangLine =
    locale === 'en'
      ? `- [Hebrew Version (llms.txt?lang=he)](${getAbsoluteUrl('/llms.txt?lang=he')})`
      : `- [English Version (llms.txt)](${getAbsoluteUrl('/llms.txt')})`

  const langSuffix = locale === 'he' ? '?lang=he' : ''

  return [
    `# ${owner} — ${role}`,
    '',
    `> ${bio}`,
    '',
    `- **${l.status}**: ${status}`,
    `- **${l.location}**: ${location}`,
    `- **${l.coreSkills}**: ${skills}`,
    '',
    `## ${l.keyResources}`,
    '',
    `- [${l.fullDossier}](${getAbsoluteUrl(`/llms-full.txt${langSuffix}`)})`,
    `- [${l.overview}](${getAbsoluteUrl(`/overview.md${langSuffix}`)}) ([HTML](${getAbsoluteUrl('/overview')}))`,
    `- [${l.resumeContact}](${getAbsoluteUrl(`/resume.md${langSuffix}`)}) ([HTML](${getAbsoluteUrl('/resume')}))`,
    `- [${l.resumePdf}](${resumeUrl})`,
    altLangLine,
    '',
    `## ${l.contactProfiles}`,
    '',
    ...contactLines,
    '',
    `## ${l.engineeringProjects}`,
    '',
    ...projectLines,
    '',
  ].join('\n')
}

export function generateOverviewMarkdown(locale: Locale = 'en'): string {
  const l = labels[locale]
  const owner = resolveText(siteContent.brand.ownerName, locale)
  const heading = resolveText(siteContent.overview.heading, locale)
  const bio = resolveText(siteContent.overview.bio, locale)
  const location = resolveText(siteContent.overview.location, locale)
  const status = resolveText(siteContent.overview.status, locale)
  const langSuffix = locale === 'he' ? '?lang=he' : ''

  const highlights = siteContent.overview.highlights.map(
    (item) => `- **${resolveText(item.label, locale)}**: ${resolveText(item.value, locale)}`
  )

  return [
    `# ${owner} — ${heading}`,
    '',
    bio,
    '',
    `- **${l.location}**: ${location}`,
    `- **${l.status}**: ${status}`,
    '',
    `## ${l.highlights}`,
    '',
    ...highlights,
    '',
    `- [llms.txt](${getAbsoluteUrl(`/llms.txt${langSuffix}`)})`,
    `- [${l.fullDossier}](${getAbsoluteUrl(`/llms-full.txt${langSuffix}`)})`,
    `- [${l.resumeContact}](${getAbsoluteUrl(`/resume.md${langSuffix}`)})`,
    '',
  ].join('\n')
}

export function generateResumeMarkdown(locale: Locale = 'en'): string {
  const l = labels[locale]
  const owner = resolveText(siteContent.brand.ownerName, locale)
  const heading = resolveText(siteContent.resume.heading, locale)
  const bio = resolveText(siteContent.resume.bio, locale)
  const resumeUrl = getAbsoluteUrl(resolveText(siteContent.resume.resumeUrl, locale))
  const skills = siteContent.resume.skills.map((skill) => `- ${resolveText(skill, locale)}`)

  const contacts = siteContent.resume.contactItems.map((item) => {
    const label = resolveText(item.label, locale)
    const value = resolveText(item.value, locale)
    return item.href ? `- **${label}**: [${value}](${item.href})` : `- **${label}**: ${value}`
  })

  return [
    `# ${owner} — ${resolveText(siteContent.resume.eyebrow, locale)}`,
    '',
    `## ${heading}`,
    '',
    bio,
    '',
    `- **${l.resumePdf}**: [${resolveText(siteContent.resume.resumeFileName, locale)}](${resumeUrl})`,
    '',
    `## ${l.contactInfo}`,
    '',
    ...contacts,
    '',
    `## ${resolveText(siteContent.resume.coreSkillsLabel, locale)}`,
    '',
    ...skills,
    '',
    `- [llms.txt](${getAbsoluteUrl(`/llms.txt${locale === 'he' ? '?lang=he' : ''}`)})`,
    `- [${l.fullDossier}](${getAbsoluteUrl(`/llms-full.txt${locale === 'he' ? '?lang=he' : ''}`)})`,
    '',
  ].join('\n')
}

export function generateProjectsIndexMarkdown(locale: Locale = 'en'): string {
  const l = labels[locale]
  const owner = resolveText(siteContent.brand.ownerName, locale)
  const heading = resolveText(siteContent.projectsGrid.heading, locale)
  const bio = resolveText(siteContent.overview.bio, locale)
  const langSuffix = locale === 'he' ? '?lang=he' : ''

  const items = projectCards.map((project) => {
    const title = resolveText(project.title, locale)
    const label = resolveText(project.label, locale)
    const status = resolveText(project.status.label, locale)
    const description = resolveText(project.description, locale)
    const tags = project.tags.map((tag) => resolveText(tag, locale)).join(', ')
    return [
      `## ${title}`,
      '',
      `- **${l.category}**: ${project.category} (${label})`,
      `- **${l.status}**: ${status}`,
      `- **${l.tags}**: ${tags}`,
      `- **${l.markdownUrl}**: ${getAbsoluteUrl(`/projects/${project.id}.md${langSuffix}`)}`,
      `- **${l.htmlUrl}**: ${getAbsoluteUrl(`/projects/${project.id}`)}`,
      ...(project.githubUrl ? [`- **${l.githubRepo}**: ${project.githubUrl}`] : []),
      ...(project.hardwareUrl ? [`- **${l.hardwareFiles}**: ${project.hardwareUrl}`] : []),
      '',
      description,
    ].join('\n')
  })

  return [
    `# ${owner} — ${heading}`,
    '',
    `> ${bio}`,
    '',
    `- [${l.overview}](${getAbsoluteUrl(`/overview.md${langSuffix}`)})`,
    `- [${l.resumeContact}](${getAbsoluteUrl(`/resume.md${langSuffix}`)})`,
    `- [llms.txt](${getAbsoluteUrl(`/llms.txt${langSuffix}`)})`,
    `- [${l.fullDossier}](${getAbsoluteUrl(`/llms-full.txt${langSuffix}`)})`,
    '',
    ...items,
    '',
  ].join('\n\n')
}

export function generateProjectMarkdown(projectId: string, locale: Locale = 'en'): string | null {
  const project = projectCards.find((item) => item.id === projectId)
  if (!project) return null
  return `${renderProjectDetailBody(project, locale)}\n`
}

export function generateLlmsFullTxt(locale: Locale = 'en'): string {
  const sections: string[] = [
    generateOverviewMarkdown(locale).trim(),
    '---',
    generateResumeMarkdown(locale).trim(),
  ]

  for (const project of projectCards) {
    sections.push('---', renderProjectDetailBody(project, locale).trim())
  }

  return `${sections.join('\n\n')}\n`
}

export function generateMarkdownForPath(pathname: string, locale: Locale = 'en'): string | null {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/'
  if (normalized === '/' || normalized === '/index' || normalized === '/projects') {
    return generateProjectsIndexMarkdown(locale)
  }
  if (normalized === '/overview') {
    return generateOverviewMarkdown(locale)
  }
  if (normalized === '/resume') {
    return generateResumeMarkdown(locale)
  }
  if (normalized.startsWith('/projects/')) {
    const id = normalized.slice('/projects/'.length)
    return generateProjectMarkdown(id, locale)
  }
  return null
}
