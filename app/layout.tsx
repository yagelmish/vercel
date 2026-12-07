import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Heebo, Geist_Mono } from 'next/font/google'
import { ClarityAnalytics } from '@/components/clarity-analytics'
import { LanguageProvider } from '@/components/language-provider'
import { buildMarkdownAlternates, buildPortfolioJsonLd, SITE_URL } from '@/lib/site-config'
import { siteContent } from '@/lib/site-content'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const heebo = Heebo({ subsets: ['hebrew', 'latin'], variable: '--font-heebo' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteContent.meta.title.en,
  description: siteContent.meta.description.en,
  alternates: {
    canonical: '/',
    types: buildMarkdownAlternates(),
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: siteContent.meta.title.en,
    description: siteContent.meta.description.en,
    siteName: siteContent.brand.ownerName.en,
  },
  verification: {
    google: 'qDXKXi56U-PLH-F8sJVOZ4N7s4EePWHVGEVzJgTqCXw',
  },
  icons: {
    icon: '/icon.svg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#09090b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = buildPortfolioJsonLd()

  return (
    <html
      lang="en"
      dir="ltr"
      className={`dark ${inter.variable} ${heebo.variable} ${geistMono.variable} bg-background`}
    >
      <body className="antialiased bg-background text-foreground font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <LanguageProvider>{children}</LanguageProvider>
        {process.env.NODE_ENV === 'production' && (
          <>
            <Analytics />
            <ClarityAnalytics />
          </>
        )}
      </body>
    </html>
  )
}
