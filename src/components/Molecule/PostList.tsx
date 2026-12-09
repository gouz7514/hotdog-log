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
      {posts.map(({ id, title, summary, date }) => (
        <li key={id}>
          <Link
            href={localePath(locale, `/blog/${id}`)}
            className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 py-2"
          >
            <span className="whitespace-nowrap text-gray">
              {dayjs(date).format('YY.MM.DD')}
            </span>
            <span className="underline">{title}</span>
            <span className="col-start-2 truncate opacity-60">{summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
