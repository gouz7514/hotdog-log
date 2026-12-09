import Link from 'next/link'

import { Locale, localePath, t } from '@/lib/translations'
import { Post } from '@/types/types'

interface PostNavigationProps {
  prev?: Post
  next?: Post
  locale: Locale
}

// 이전 글(더 오래된 글)은 왼쪽, 다음 글(더 최신 글)은 오른쪽. 없는 쪽은 비워둔다
export function PostNavigation({ prev, next, locale }: PostNavigationProps) {
  if (!prev && !next) return null

  return (
    <nav className="mt-10 grid grid-cols-2 gap-6">
      {prev && (
        <Link
          href={localePath(locale, `/post/${prev.id}`)}
          className="group col-start-1"
        >
          <span className="text-[0.8rem] text-gray">
            ← {t(locale, 'posts.prev')}
          </span>
          <span className="mt-1 line-clamp-2 block font-bold break-keep group-hover:underline">
            {prev.title}
          </span>
        </Link>
      )}
      {next && (
        <Link
          href={localePath(locale, `/post/${next.id}`)}
          className="group col-start-2 text-right"
        >
          <span className="text-[0.8rem] text-gray">
            {t(locale, 'posts.next')} →
          </span>
          <span className="mt-1 line-clamp-2 block font-bold break-keep group-hover:underline">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  )
}
