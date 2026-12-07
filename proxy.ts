import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

function parseQuality(part: string): { type: string; q: number } {
  const segments = part.split(';').map((segment) => segment.trim())
  const type = (segments[0] || '').toLowerCase()
  let q = 1

  for (const param of segments.slice(1)) {
    const [key, val] = param.split('=').map((item) => item.trim().toLowerCase())
    if (key === 'q' && val !== undefined) {
      const parsed = Number.parseFloat(val)
      if (!Number.isNaN(parsed)) {
        q = parsed
      }
    }
  }

  return { type, q }
}

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false

  let markdownQ = 0
  let htmlQ = 0

  for (const part of acceptHeader.split(',')) {
    const { type, q } = parseQuality(part)
    if (type === 'text/markdown') {
      markdownQ = Math.max(markdownQ, q)
    } else if (type === 'text/html') {
      htmlQ = Math.max(htmlQ, q)
    }
  }

  return markdownQ > 0 && markdownQ >= htmlQ
}

function isInternalNextRequest(request: NextRequest): boolean {
  const accept = (request.headers.get('accept') || '').toLowerCase()
  return (
    Boolean(request.headers.get('rsc')) ||
    Boolean(request.headers.get('next-router-state-tree')) ||
    Boolean(request.headers.get('next-router-prefetch')) ||
    request.nextUrl.searchParams.has('_rsc') ||
    accept.includes('text/x-component')
  )
}

function buildMarkdownRewriteUrl(request: NextRequest, targetPath: string): URL {
  const url = request.nextUrl.clone()
  url.pathname = '/api/markdown'
  url.searchParams.set('path', targetPath)
  return url
}

export function proxy(request: NextRequest) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return NextResponse.next()
  }

  if (isInternalNextRequest(request)) {
    return NextResponse.next()
  }

  const { pathname } = request.nextUrl

  if (pathname.endsWith('.md')) {
    const stripped = pathname.slice(0, -3)
    const targetPath = stripped === '' || stripped === '/index' ? '/' : stripped
    return NextResponse.rewrite(buildMarkdownRewriteUrl(request, targetPath))
  }

  if (prefersMarkdown(request.headers.get('accept'))) {
    return NextResponse.rewrite(buildMarkdownRewriteUrl(request, pathname))
  }

  const response = NextResponse.next()
  response.headers.append('Vary', 'Accept')
  response.headers.append(
    'Link',
    '</llms.txt>; rel="alternate"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown"'
  )
  return response
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|llms\\.txt|llms-full\\.txt|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|mp4|webm|pdf|css|js|map|woff|woff2|txt|xml|json)).*)',
  ],
}
