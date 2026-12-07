'use client'

import Script from 'next/script'
import type { Locale } from '@/lib/i18n'

const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_ID || 'zp8t62n0u3'

type ClarityCommandQueue = ((...args: unknown[]) => void) & {
  q?: unknown[][]
}

declare global {
  interface Window {
    clarity?: ClarityCommandQueue
  }
}

function callClarity(...args: unknown[]) {
  if (typeof window === 'undefined' || process.env.NODE_ENV !== 'production') {
    return
  }

  if (!window.clarity) {
    const stub: ClarityCommandQueue = (...fnArgs: unknown[]) => {
      stub.q = stub.q ?? []
      stub.q.push(fnArgs)
    }
    stub.q = []
    window.clarity = stub
  }

  window.clarity(...args)
}

/**
 * Tags and records the active portfolio section or project view in Clarity.
 */
export function trackClaritySection(section: string, viewType: string) {
  callClarity('set', 'section', section)
  callClarity('set', 'view_type', viewType)
  callClarity('event', `section:${section}`)
}

/**
 * Tags and records the active UI language (`en` / `he`) in Clarity.
 */
export function trackClarityLocale(locale: Locale) {
  callClarity('set', 'locale', locale)
  callClarity('event', `locale:${locale}`)
}

export function ClarityAnalytics() {
  if (!CLARITY_PROJECT_ID) {
    return null
  }

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(CLARITY_PROJECT_ID)});`}
    </Script>
  )
}
