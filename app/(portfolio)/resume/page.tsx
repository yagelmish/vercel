import type { Metadata } from 'next'
import { ResumeSection } from '@/components/sections/resume-section'
import { buildMarkdownAlternates } from '@/lib/site-config'
import { siteContent } from '@/lib/site-content'

export const metadata: Metadata = {
  title: `Resume & Contact | ${siteContent.brand.ownerName.en}`,
  description: siteContent.resume.bio.en,
  alternates: {
    canonical: '/resume',
    types: buildMarkdownAlternates('/resume.md'),
  },
  openGraph: {
    title: `${siteContent.brand.ownerName.en} — Resume & Contact`,
    description: siteContent.resume.bio.en,
    url: '/resume',
  },
}

export default function ResumePage() {
  return <ResumeSection />
}
