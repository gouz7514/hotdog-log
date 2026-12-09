import dayjs from 'dayjs'
import Link from 'next/link'

import { PostListItem } from '@/lib/series'
import { Locale, localePath, t } from '@/lib/translations'

interface PostListProps {
  items: PostListItem[]
  locale: Locale
}

const rowClassName = 'grid grid-cols-[auto_minmax(0,1fr)] gap-x-4'

function PostDate({ date }: { date: string }) {
  return (
    <span className="whitespace-nowrap text-gray tabular-nums">
      {dayjs(date).format('YY.MM.DD')}
    </span>
  )
}

export function PostList({ items, locale }: PostListProps) {
  return (
    <ul>
      {items.map(item =>
        item.type === 'post' ? (
          <li key={item.post.id} className={`${rowClassName} py-2`}>
            <PostDate date={item.post.date} />
            <Link
              href={localePath(locale, `/post/${item.post.id}`)}
              className="justify-self-start underline"
            >
              {item.post.title}
            </Link>
          </li>
        ) : (
          <li key={item.name}>
            {/* 시리즈는 한 줄로 접어두고 누르면 편 목록을 펼친다.
                행 전체가 아니라 시리즈명 부분만 눌리도록 summary의 포인터 이벤트를 끈다 */}
            <details className="group">
              <summary
                className={`${rowClassName} pointer-events-none py-2 list-none [&::-webkit-details-marker]:hidden`}
              >
                <PostDate date={item.date} />
                <span className="pointer-events-auto cursor-pointer justify-self-start">
                  [{t(locale, 'posts.series')}]{' '}
                  <span className="underline">{item.name}</span>{' '}
                  <span className="text-gray">
                    ({item.posts.length}){' '}
                    <span className="inline-block transition-transform group-open:rotate-180">
                      ▾
                    </span>
                  </span>
                </span>
              </summary>
              <ul className="mb-2">
                {item.posts.map(post => (
                  <li key={post.id} className={`${rowClassName} py-1`}>
                    <PostDate date={post.date} />
                    <span className="border-l border-border pl-3">
                      <Link
                        href={localePath(locale, `/post/${post.id}`)}
                        className="underline"
                      >
                        {post.title}
                      </Link>
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ),
      )}
    </ul>
  )
}
