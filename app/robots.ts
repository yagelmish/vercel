import type { MetadataRoute } from 'next'
import { getAbsoluteUrl, SITE_URL } from '@/lib/site-config'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: [
          'OAI-SearchBot',
          'ChatGPT-User',
          'GPTBot',
          'ClaudeBot',
          'Claude-User',
          'Claude-SearchBot',
          'PerplexityBot',
          'Perplexity-User',
          'Googlebot',
          'Google-Extended',
          'Bingbot',
          'Applebot',
          'Applebot-Extended',
          'DuckAssistBot',
          'Meta-ExternalAgent',
        ],
        allow: '/',
      },
    ],
    sitemap: getAbsoluteUrl('/sitemap.xml'),
    host: SITE_URL,
  }
}
