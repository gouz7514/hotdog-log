import { describe, expect, it } from 'vitest'

import { localePath, switchLocalePath } from './translations'

describe('localePath', () => {
  it('기본 언어(ko)는 접두사를 붙이지 않는다', () => {
    expect(localePath('ko', '/')).toBe('/')
    expect(localePath('ko', '/post')).toBe('/post')
  })

  it('그 외 언어는 접두사를 붙인다', () => {
    expect(localePath('en', '/')).toBe('/en')
    expect(localePath('en', '/post/logger-for-fe')).toBe(
      '/en/post/logger-for-fe',
    )
  })
})

describe('switchLocalePath', () => {
  it('한국어 페이지에서 영어 페이지로 이동한다', () => {
    expect(switchLocalePath('/', 'en')).toBe('/en')
    expect(switchLocalePath('/post/logger-for-fe', 'en')).toBe(
      '/en/post/logger-for-fe',
    )
  })

  // 정적 생성된 페이지에서는 usePathname이 rewrite된 내부 경로를 돌려준다
  it('내부 경로(/ko/...)가 들어와도 ko 접두사를 붙이지 않는다', () => {
    expect(switchLocalePath('/ko', 'en')).toBe('/en')
    expect(switchLocalePath('/ko/post', 'en')).toBe('/en/post')
    expect(switchLocalePath('/ko/work/pinit', 'en')).toBe('/en/work/pinit')
  })

  it('영어 페이지에서 한국어 페이지로 이동한다', () => {
    expect(switchLocalePath('/en', 'ko')).toBe('/')
    expect(switchLocalePath('/en/post', 'ko')).toBe('/post')
    expect(switchLocalePath('/en/post/react-19', 'ko')).toBe('/post/react-19')
  })

  it('언어 접두사처럼 시작하는 다른 경로는 건드리지 않는다', () => {
    expect(switchLocalePath('/english-post', 'en')).toBe('/en/english-post')
  })
})
