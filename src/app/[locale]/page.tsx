import Link from 'next/link'

import { PostList } from '@/components/Molecule'
import { pageMetadata } from '@/lib/metadata'
import { getAllPostData } from '@/lib/posts'
import { localePath, t, toLocale } from '@/lib/translations'

const RECENT_POST_COUNT = 3

export async function generateMetadata({ params }: PageProps<'/[locale]'>) {
  const locale = toLocale((await params).locale)
  return pageMetadata({ locale, path: '/' })
}

export default async function Home({ params }: PageProps<'/[locale]'>) {
  const locale = toLocale((await params).locale)
  const recentPosts = getAllPostData(locale).slice(0, RECENT_POST_COUNT)

  return (
    <main className="page-container mb-10 font-mono text-[0.9rem] sm:text-base">
      <p className="mb-8 font-sans text-[1.1rem] whitespace-pre-line">
        {t(locale, 'home.intro')}
      </p>
      <h2 className="mb-4 font-sans text-[1.25rem]">
        {t(locale, 'home.posts')}
      </h2>
      <PostList posts={recentPosts} locale={locale} />
      <Link
        href={localePath(locale, '/post')}
        className="mt-6 block py-3 text-center underline"
      >
        {t(locale, 'posts.readMore')}
      </Link>
    </main>
  )
}
