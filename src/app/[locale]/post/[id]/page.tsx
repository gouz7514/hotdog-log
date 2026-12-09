import fs from 'fs'
import path from 'path'

import { PostNavigation, SeriesNavigation } from '@/components/Molecule'
import { MarkdownLayout } from '@/components/Template'
import { pageMetadata } from '@/lib/metadata'
import { getAllPostData, getPostData } from '@/lib/posts'
import { getSeriesPosts } from '@/lib/series'
import { locales, toLocale } from '@/lib/translations'

export const dynamicParams = false

// 모든 한국어 글에 대해 ko/en 경로를 모두 생성 (영어 버전이 없으면 한국어로 대체)
export function generateStaticParams() {
  const koDirectory = path.join(process.cwd(), 'src/content/posts/ko')
  const ids = fs
    .readdirSync(koDirectory)
    .filter(fileName => fileName.endsWith('.mdx'))
    .map(fileName => fileName.replace(/\.mdx$/, ''))

  return locales.flatMap(locale => ids.map(id => ({ locale, id })))
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/post/[id]'>) {
  const { locale, id } = await params
  const post = await getPostData(id, toLocale(locale))

  return pageMetadata({
    locale: toLocale(locale),
    path: `/post/${id}`,
    title: post.title,
    description: post.summary,
  })
}

export default async function Post({
  params,
}: PageProps<'/[locale]/post/[id]'>) {
  const { locale: rawLocale, id } = await params
  const locale = toLocale(rawLocale)
  const post = await getPostData(id, locale)

  // 최신순 목록 기준: 이전 글은 한 칸 뒤(더 오래된 글), 다음 글은 한 칸 앞
  const posts = getAllPostData(locale)
  const index = posts.findIndex(item => item.id === id)

  return (
    <MarkdownLayout
      title={post.title}
      date={post.date}
      header={
        post.series && (
          <SeriesNavigation
            name={post.series}
            posts={getSeriesPosts(posts, post.series)}
            currentId={id}
            locale={locale}
          />
        )
      }
      footer={
        <PostNavigation
          prev={posts[index + 1]}
          next={posts[index - 1]}
          locale={locale}
        />
      }
    >
      {post.content}
    </MarkdownLayout>
  )
}
