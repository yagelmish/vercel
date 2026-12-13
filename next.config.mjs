/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pub-b16c822b522a4938a55d22320ecd1d0f.r2.dev',
        pathname: '/media/**',
      },
    ],
  },
  async rewrites() {
    return [
      { source: '/.well-known/llms.txt', destination: '/llms.txt' },
      { source: '/.well-known/llms-full.txt', destination: '/llms-full.txt' },
    ]
  },
}

export default nextConfig
