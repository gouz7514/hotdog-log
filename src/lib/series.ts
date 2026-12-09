import { Post } from '@/types/types'

export type PostListItem =
  | { type: 'post'; post: Post }
  // posts는 1편부터 순서대로, date는 가장 최근 편의 날짜
  | { type: 'series'; name: string; date: string; posts: Post[] }

// 최신순 글 목록에서 같은 시리즈 글을 한 항목으로 접는다.
// 시리즈는 가장 최근 편의 자리에 놓인다
export function groupPostsBySeries(posts: Post[]) {
  const items: PostListItem[] = []
  const seriesItems = new Map<
    string,
    Extract<PostListItem, { type: 'series' }>
  >()

  posts.forEach(post => {
    if (!post.series) {
      items.push({ type: 'post', post })
      return
    }

    const seriesItem = seriesItems.get(post.series)
    if (seriesItem) {
      seriesItem.posts.unshift(post)
      return
    }

    const newItem = {
      type: 'series' as const,
      name: post.series,
      date: post.date,
      posts: [post],
    }
    seriesItems.set(post.series, newItem)
    items.push(newItem)
  })

  return items
}

// 글이 속한 시리즈의 전체 편 목록 (1편부터)
export function getSeriesPosts(posts: Post[], series: string) {
  return posts
    .filter(post => post.series === series)
    .sort((a, b) => (a.date < b.date ? -1 : 1))
}
