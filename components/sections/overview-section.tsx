'use client'

import { MapPin, Circle } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { getStableTextKey } from '@/lib/i18n'
import { getMediaUrl } from '@/lib/media'
import { siteContent } from '@/lib/site-content'

export function OverviewSection() {
  const { t } = useLanguage()

  return (
    <section className="relative mx-auto max-w-3xl pb-24 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 start-0 end-0 md:start-72 z-0 h-[42vh] sm:h-[48vh] md:h-[50vh] overflow-hidden select-none"
        style={{
          maskImage:
            'linear-gradient(to top, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.78) 30%, rgba(0, 0, 0, 0.25) 68%, rgba(0, 0, 0, 0) 100%)',
          WebkitMaskImage:
            'linear-gradient(to top, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.78) 30%, rgba(0, 0, 0, 0.25) 68%, rgba(0, 0, 0, 0) 100%)',
        }}
      >
        <img
          src={getMediaUrl(siteContent.overview.backgroundImage)}
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
          className="h-full w-full object-cover object-center opacity-55 md:opacity-60"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(3, 1, 8, 0.15) 0%, rgba(3, 1, 8, 0.5) 55%, rgba(3, 1, 8, 0.95) 100%)',
          }}
        />
      </div>

      <div className="relative z-10">
        <p className="font-mono text-sm ltr:tracking-widest rtl:tracking-normal text-accent">
          {t(siteContent.overview.eyebrow)}
        </p>
        <h1 className="mt-4 text-balance text-3xl font-semibold leading-tight text-foreground sm:text-4xl md:text-5xl">
          {t(siteContent.overview.heading)}
        </h1>
        <p className="mt-6 text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
          {t(siteContent.overview.bio)}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-[#0a0814]/82 px-4 py-2 text-sm text-foreground">
            <MapPin className="size-4 text-primary" />
            {t(siteContent.overview.location)}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm text-accent">
            <Circle className="size-2.5 fill-accent text-accent" />
            {t(siteContent.overview.status)}
          </span>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {siteContent.overview.highlights.map((item) => (
            <div
              key={getStableTextKey(item.label)}
              className="min-w-0 rounded-xl border border-border bg-[#0a0814]/82 p-5"
            >
              <p className="font-mono text-xs ltr:tracking-widest rtl:tracking-normal text-muted-foreground">
                {t(item.label).toUpperCase()}
              </p>
              <p className="mt-2 font-medium text-foreground break-words">
                <span dir={typeof item.value === 'string' ? 'ltr' : undefined} className="inline-block max-w-full break-words">
                  {t(item.value)}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
