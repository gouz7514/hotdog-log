import { Post } from '@/types/types'

export type PostListItem =
  | { type: 'post'; post: Post }
  | { type: 'series'; name: string; date: string; posts: Post[] }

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

export function getSeriesPosts(posts: Post[], series: string) {
  return posts
    .filter(post => post.series === series)
    .sort((a, b) => (a.date < b.date ? -1 : 1))
}
