import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['192.168.*.*'],
  images: {
    qualities: [20, 40, 60, 80, 100],
  },
  async redirects() {
    return [
      ['posts', 'post'],
      ['blog', 'post'],
      ['portfolio', 'work'],
    ].flatMap(([from, to]) => [
      {
        source: `/${from}/:path*`,
        destination: `/${to}/:path*`,
        permanent: true,
      },
      {
        source: `/en/${from}/:path*`,
        destination: `/en/${to}/:path*`,
        permanent: true,
      },
    ])
  },
}

export default nextConfig
