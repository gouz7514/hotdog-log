import { NextResponse } from 'next/server'

import { defaultLocale, isLocale } from '@/lib/translations'

import type { NextRequest } from 'next/server'

function getPreferredLocale(request: NextRequest) {
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value
  if (cookieLocale && isLocale(cookieLocale)) return cookieLocale

  const languages = (request.headers.get('accept-language') ?? '')
    .split(',')
    .map(language => language.split(';')[0].trim().slice(0, 2))

  return languages.find(isLocale) ?? defaultLocale
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const [, firstSegment] = pathname.split('/')

  if (firstSegment === defaultLocale) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(defaultLocale.length + 1) || '/'
    return NextResponse.redirect(url)
  }

  if (isLocale(firstSegment)) return NextResponse.next()

  if (pathname === '/' && getPreferredLocale(request) !== defaultLocale) {
    const url = request.nextUrl.clone()
    url.pathname = `/${getPreferredLocale(request)}`
    return NextResponse.redirect(url)
  }

  const url = request.nextUrl.clone()
  url.pathname = `/${defaultLocale}${pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: [
    '/((?!_next|api|.*\\.(?:xml|txt|ico|png|jpe?g|webp|gif|svg|json|pdf)$).*)',
  ],
}
