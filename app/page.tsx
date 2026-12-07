'use client'

import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { trackClarityLocale, trackClaritySection } from '@/components/clarity-analytics'
import { Sidebar } from '@/components/sidebar'
import { OverviewSection } from '@/components/sections/overview-section'
import { ProjectsGrid } from '@/components/sections/projects-grid'
import { ResumeSection } from '@/components/sections/resume-section'
import { ProjectDetail } from '@/components/project-detail'
import { useLanguage } from '@/components/language-provider'
import { projectCards, type SectionId } from '@/lib/portfolio-data'
import { siteContent } from '@/lib/site-content'
import { cn } from '@/lib/utils'

export default function Page() {
  const [active, setActive] = useState<SectionId>('projects')
  const [mobileOpen, setMobileOpen] = useState(false)
  const { locale, t } = useLanguage()

  useEffect(() => {
    const viewType = projectCards.some((p) => p.id === active) ? 'project' : active
    trackClaritySection(active, viewType)
  }, [active])

  useEffect(() => {
    trackClarityLocale(locale)
  }, [locale])

  return (
    <div className="relative flex min-h-screen overflow-x-clip bg-[#030108]">
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: [
            'radial-gradient(520px circle at 12% 14%, rgba(126, 34, 206, 0.28), rgba(126, 34, 206, 0.08) 45%, transparent 72%)',
            'radial-gradient(520px circle at 88% 86%, rgba(29, 78, 216, 0.28), rgba(29, 78, 216, 0.08) 45%, transparent 72%)',
            'radial-gradient(400px circle at 50% 42%, rgba(79, 70, 229, 0.18), rgba(79, 70, 229, 0.05) 45%, transparent 72%)',
            'linear-gradient(to bottom right, #07051a, #030108, #0a061e)',
          ].join(', '),
        }}
      />

      <aside className="fixed inset-y-0 start-0 z-40 hidden w-72 border-e border-purple-500/20 bg-[#0a0518]/92 shadow-[8px_0_30px_rgba(139,92,246,0.07)] rtl:shadow-[-8px_0_30px_rgba(139,92,246,0.07)] md:block">
        <Sidebar active={active} onSelect={setActive} onCloseMobile={() => setMobileOpen(false)} />
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#030108]/85 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        aria-hidden={!mobileOpen}
        className={cn(
          'fixed inset-y-0 start-0 z-50 w-72 border-e border-purple-500/20 bg-[#0a0518]/95 shadow-[8px_0_30px_rgba(139,92,246,0.1)] rtl:shadow-[-8px_0_30px_rgba(139,92,246,0.1)] transition-[transform,visibility] duration-300 md:hidden',
          mobileOpen ? 'translate-x-0 visible' : 'ltr:-translate-x-full rtl:translate-x-full invisible pointer-events-none'
        )}
      >
        <Sidebar active={active} onSelect={setActive} onCloseMobile={() => setMobileOpen(false)} />
      </aside>

      <div className="relative z-10 flex min-w-0 flex-1 flex-col md:ps-72">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-purple-500/20 bg-[#0a0518]/95 px-4 py-3 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={t(siteContent.sidebar.openMenuAriaLabel)}
            className="rounded-md p-1.5 text-white hover:bg-white/10"
          >
            <Menu className="size-5" />
          </button>
          <span className="font-mono text-[11px] uppercase ltr:tracking-[0.25em] rtl:tracking-normal text-[#00f0ff]">
            {t(siteContent.brand.ownerName)}
          </span>
        </header>

        <main className="min-w-0 flex-1 px-4 py-8 sm:px-10 sm:py-14 lg:px-14 lg:py-16 max-w-7xl mx-auto w-full">
          {active === 'overview' && <OverviewSection />}
          {active === 'projects' && <ProjectsGrid onSelectProject={setActive} />}

          {/* Reset component state on project switch */}
          {projectCards.some((p) => p.id === active) && (
            <ProjectDetail key={active} projectId={active} onBack={() => setActive('projects')} />
          )}
          {active === 'resume' && <ResumeSection />}
        </main>
      </div>
    </div>
  )
}
