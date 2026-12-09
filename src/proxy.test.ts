import { NextRequest } from 'next/server'
import { describe, expect, it } from 'vitest'

import { proxy } from './proxy'

function request(path: string, headers: Record<string, string> = {}) {
  return new NextRequest(new URL(path, 'https://hakjae.dev'), { headers })
}

const rewriteTarget = (response: Response) =>
  response.headers.get('x-middleware-rewrite')

describe('proxy', () => {
  it('접두사 없는 주소는 /ko 내부 경로로 rewrite한다', () => {
    const response = proxy(request('/post/logger-for-fe'))
    expect(rewriteTarget(response)).toBe(
      'https://hakjae.dev/ko/post/logger-for-fe',
    )
  })

  it('/ko/... 로 들어오면 접두사 없는 주소로 redirect한다', () => {
    const response = proxy(request('/ko/post'))
    expect(response.status).toBe(307)
    expect(response.headers.get('location')).toBe('https://hakjae.dev/post')
  })

  it('/en/... 은 그대로 통과시킨다', () => {
    const response = proxy(request('/en/post'))
    expect(rewriteTarget(response)).toBeNull()
    expect(response.headers.get('location')).toBeNull()
  })

  it('루트에서 브라우저 언어가 영어면 /en으로 redirect한다', () => {
    const response = proxy(
      request('/', { 'accept-language': 'en-US,en;q=0.9' }),
    )
    expect(response.headers.get('location')).toBe('https://hakjae.dev/en')
  })

  it('루트에서도 NEXT_LOCALE 쿠키가 브라우저 언어보다 우선한다', () => {
    const response = proxy(
      request('/', {
        'accept-language': 'en-US,en;q=0.9',
        cookie: 'NEXT_LOCALE=ko',
      }),
    )
    expect(response.headers.get('location')).toBeNull()
    expect(rewriteTarget(response)).toBe('https://hakjae.dev/ko')
  })
})
