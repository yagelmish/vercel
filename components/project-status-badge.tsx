'use client'

import { useLanguage } from '@/components/language-provider'
import type { ProjectStatus, ProjectStatusTone } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

const toneStyles: Record<ProjectStatusTone, { pill: string; dot: string }> = {
  active: {
    pill: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300',
    dot: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]',
  },
  pilot: {
    pill: 'border-[#00f0ff]/35 bg-[#00f0ff]/10 text-[#00f0ff]',
    dot: 'bg-[#00f0ff] shadow-[0_0_8px_rgba(0,240,255,0.85)]',
  },
  progress: {
    pill: 'border-amber-400/35 bg-amber-400/10 text-amber-300',
    dot: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]',
  },
  completed: {
    pill: 'border-white/20 bg-white/[0.06] text-slate-200',
    dot: 'bg-slate-300',
  },
}

interface ProjectStatusBadgeProps {
  status: ProjectStatus
  prefix?: string
  size?: 'sm' | 'md'
  className?: string
}

/**
 * Renders a localized status pill for a project card or detail header.
 */
export function ProjectStatusBadge({
  status,
  prefix,
  size = 'sm',
  className,
}: ProjectStatusBadgeProps) {
  const { t } = useLanguage()
  const styles = toneStyles[status.tone]

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border font-mono font-medium leading-none backdrop-blur-sm',
        size === 'sm' ? 'gap-1.5 px-2.5 py-1 text-[10px]' : 'gap-2 px-3 py-1.5 text-xs',
        styles.pill,
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn('shrink-0 rounded-full', size === 'sm' ? 'size-1.5' : 'size-2', styles.dot)}
      />
      <span>
        {prefix && <span className="opacity-75">{prefix}: </span>}
        {t(status.label)}
      </span>
    </span>
  )
}
