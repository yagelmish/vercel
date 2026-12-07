import type { Metadata } from 'next'
import { OverviewSection } from '@/components/sections/overview-section'
import { buildMarkdownAlternates } from '@/lib/site-config'
import { siteContent } from '@/lib/site-content'

export const metadata: Metadata = {
  title: `Overview | ${siteContent.brand.ownerName.en}`,
  description: siteContent.overview.bio.en,
  alternates: {
    canonical: '/overview',
    types: buildMarkdownAlternates('/overview.md'),
  },
  openGraph: {
    title: `${siteContent.brand.ownerName.en} — ${siteContent.overview.heading.en}`,
    description: siteContent.overview.bio.en,
    url: '/overview',
  },
}

export default function OverviewPage() {
  return <OverviewSection />
}
