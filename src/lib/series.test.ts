import { describe, expect, it } from 'vitest'

import { Post } from '@/types/types'

import { getSeriesPosts, groupPostsBySeries } from './series'

const post = (id: string, date: string, series?: string): Post => ({
  id,
  title: id,
  summary: '',
  tags: [],
  date,
  series,
})

// 최신순으로 정렬된 목록 (getAllPostData와 같은 순서)
const posts = [
  post('latest', '2024-03-01'),
  post('a-2', '2024-02-02', 'A'),
  post('middle', '2024-02-01'),
  post('a-1', '2024-01-02', 'A'),
  post('oldest', '2024-01-01'),
]

describe('groupPostsBySeries', () => {
  it('같은 시리즈 글을 가장 최근 편 자리에 한 항목으로 접는다', () => {
    const items = groupPostsBySeries(posts)

    expect(
      items.map(item => (item.type === 'post' ? item.post.id : item.name)),
    ).toEqual(['latest', 'A', 'middle', 'oldest'])
  })

  it('시리즈 항목은 1편부터 순서대로, 날짜는 최근 편 기준이다', () => {
    const series = groupPostsBySeries(posts)[1]

    expect(series).toMatchObject({ type: 'series', date: '2024-02-02' })
    expect(series.type === 'series' && series.posts.map(p => p.id)).toEqual([
      'a-1',
      'a-2',
    ])
  })
})

describe('getSeriesPosts', () => {
  it('시리즈의 글만 오래된 순으로 돌려준다', () => {
    expect(getSeriesPosts(posts, 'A').map(p => p.id)).toEqual(['a-1', 'a-2'])
  })
})
