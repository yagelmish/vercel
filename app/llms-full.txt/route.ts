import type { NextRequest } from 'next/server'
import { generateLlmsFullTxt } from '@/lib/portfolio-markdown'
import { parseLocaleParam } from '@/lib/site-config'

export function GET(request: NextRequest) {
  const locale = parseLocaleParam(request.nextUrl.searchParams.get('lang'))
  const body = generateLlmsFullTxt(locale)

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
