import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // 같은 Wi-Fi의 폰에서 dev 서버(LAN IP)로 접속할 때 dev 리소스 차단으로 하이드레이션이 안 되는 문제 방지
  allowedDevOrigins: ['192.168.*.*'],
  images: {
    qualities: [20, 40, 60, 80, 100],
  },
  // /posts → /blog → /post 로 주소 변경. 기존 링크·검색 결과를 위해 영구 리다이렉트
  async redirects() {
    return ['posts', 'blog'].flatMap(oldPath => [
      {
        source: `/${oldPath}/:path*`,
        destination: '/post/:path*',
        permanent: true,
      },
      {
        source: `/en/${oldPath}/:path*`,
        destination: '/en/post/:path*',
        permanent: true,
      },
    ])
  },
}

export default nextConfig
