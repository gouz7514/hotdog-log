'use client'

import { usePathname } from 'next/navigation'

import { Locale, switchLocalePath } from '@/lib/translations'

interface LanguageTogglerProps {
  locale: Locale
}

export function LanguageToggler({ locale }: LanguageTogglerProps) {
  const pathname = usePathname()
  const nextLocale = locale === 'ko' ? 'en' : 'ko'

  const saveLocale = () => {
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000`
  }

  return (
    <a
      href={switchLocalePath(pathname, nextLocale)}
      onClick={saveLocale}
      className="select-none"
    >
      <h4>{nextLocale === 'ko' ? '한' : 'EN'}</h4>
    </a>
  )
}
