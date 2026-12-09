import Link from 'next/link'

import { Locale, localePath } from '@/lib/translations'
import { Post } from '@/types/types'

interface SeriesNavigationProps {
  name: string
  // 1편부터 순서대로
  posts: Post[]
  currentId: string
  locale: Locale
}

export function SeriesNavigation({
  name,
  posts,
  currentId,
  locale,
}: SeriesNavigationProps) {
  const currentIndex = posts.findIndex(post => post.id === currentId)

  return (
    <nav className="mt-6 bg-background-hover px-5 py-4 text-[0.9rem]">
      <p className="font-bold">
        {name}{' '}
        <span className="font-normal text-gray tabular-nums">
          · {currentIndex + 1}/{posts.length}
        </span>
      </p>
      <ol className="mt-2 flex flex-col gap-1">
        {posts.map((post, index) => (
          <li key={post.id} className="flex gap-2">
            <span className="text-gray tabular-nums">{index + 1}.</span>
            {post.id === currentId ? (
              <span className="font-bold">{post.title}</span>
            ) : (
              <Link
                href={localePath(locale, `/post/${post.id}`)}
                className="underline"
              >
                {post.title}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
