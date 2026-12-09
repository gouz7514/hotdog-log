import { describe, expect, it } from 'vitest'

import nextConfig from './next.config'

describe('redirects', () => {
  it('바뀐 주소(/posts, /blog → /post, /portfolio → /work)를 영구 redirect한다', async () => {
    const redirects = await nextConfig.redirects!()
    const pairs = redirects.map(({ source, destination, permanent }) => [
      source,
      destination,
      permanent,
    ])

    expect(pairs).toEqual(
      expect.arrayContaining([
        ['/posts/:path*', '/post/:path*', true],
        ['/blog/:path*', '/post/:path*', true],
        ['/portfolio/:path*', '/work/:path*', true],
        ['/en/blog/:path*', '/en/post/:path*', true],
        ['/en/portfolio/:path*', '/en/work/:path*', true],
      ]),
    )
  })
})
