import en from '@/locales/en.json'
import ko from '@/locales/ko.json'

const translations = {
  ko,
  en,
}

export const locales = ['ko', 'en'] as const
export const defaultLocale = 'ko'

export type Locale = (typeof locales)[number]

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

export function toLocale(value: string): Locale {
  return isLocale(value) ? value : defaultLocale
}

// 기본 언어(ko)는 접두사 없이, 그 외 언어는 /en 처럼 접두사를 붙인다
export function localePath(locale: Locale, path: string) {
  if (locale === defaultLocale) return path
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

// 현재 경로를 다른 언어의 같은 페이지 주소로 바꾼다.
// 정적 생성된 페이지에서는 usePathname이 proxy가 rewrite한 내부 경로(/ko/...)를 돌려주므로
// 기본 언어(ko)를 포함해 앞의 언어 접두사를 항상 떼고 계산한다
export function switchLocalePath(pathname: string, nextLocale: Locale) {
  const [, firstSegment] = pathname.split('/')
  const basePath = isLocale(firstSegment)
    ? pathname.slice(firstSegment.length + 1) || '/'
    : pathname
  return localePath(nextLocale, basePath)
}

export function getTranslation(locale: Locale) {
  return translations[locale]
}

export function t(locale: Locale, key: string) {
  const keys = key.split('.')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let value: any = translations[locale]

  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k]
    } else {
      return key // fallback to key if translation not found
    }
  }

  return value
}
