import type { Metadata } from 'next'
import { OverviewSection } from '@/components/sections/overview-section'
import { siteContent } from '@/lib/site-content'

export const metadata: Metadata = {
  title: `Overview | ${siteContent.brand.ownerName.en}`,
  description: siteContent.overview.bio.en,
  alternates: {
    canonical: '/overview',
    types: {
      'text/markdown': '/overview.md',
    },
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
