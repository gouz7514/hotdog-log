import dayjs from 'dayjs'
import Link from 'next/link'

import { Locale, localePath } from '@/lib/translations'
import { Post } from '@/types/types'

interface PostListProps {
  posts: Post[]
  locale: Locale
}

export function PostList({ posts, locale }: PostListProps) {
  return (
    <ul>
      {posts.map(({ id, title, date }) => (
        <li key={id}>
          <Link
            href={localePath(locale, `/post/${id}`)}
            className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 py-2"
          >
            <span className="whitespace-nowrap text-gray tabular-nums">
              {dayjs(date).format('YY.MM.DD')}
            </span>
            <span className="underline">{title}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
