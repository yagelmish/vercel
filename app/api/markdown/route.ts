import type { NextRequest } from 'next/server'
import { generateMarkdownForPath } from '@/lib/portfolio-markdown'
import { parseLocaleParam } from '@/lib/site-config'

export function GET(request: NextRequest) {
  const targetPath = request.nextUrl.searchParams.get('path') || '/'
  const locale = parseLocaleParam(request.nextUrl.searchParams.get('lang'))
  const markdown = generateMarkdownForPath(targetPath, locale)

  if (!markdown) {
    return new Response('Not Found', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        Vary: 'Accept',
      },
    })
  }

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      Vary: 'Accept',
    },
  })
}
