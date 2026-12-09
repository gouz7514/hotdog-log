import Link from 'next/link'

import { PostList } from '@/components/Molecule'
import { ShowCase } from '@/components/Organism'
import { pageMetadata } from '@/lib/metadata'
import { getAllPostData } from '@/lib/posts'
import { groupPostsBySeries } from '@/lib/series'
import { localePath, t, toLocale } from '@/lib/translations'
import { getAllWorkItems } from '@/lib/work'

const RECENT_POST_COUNT = 3

export async function generateMetadata({ params }: PageProps<'/[locale]'>) {
  const locale = toLocale((await params).locale)
  return pageMetadata({ locale, path: '/' })
}

export default async function Home({ params }: PageProps<'/[locale]'>) {
  const locale = toLocale((await params).locale)
  const recentPosts = groupPostsBySeries(getAllPostData(locale)).slice(
    0,
    RECENT_POST_COUNT,
  )
  const works = getAllWorkItems(locale).filter(item => item.category === 'app')

  return (
    <main className="page-container mb-10 text-[0.9rem] sm:text-base">
      <p className="mb-8 text-[1.1rem] whitespace-pre-line">
        {t(locale, 'home.intro')}
      </p>
      <h2 className="mb-4 text-[1.25rem]">{t(locale, 'home.posts')}</h2>
      <PostList items={recentPosts} locale={locale} />
      <Link
        href={localePath(locale, '/post')}
        className="block py-3 text-center underline"
      >
        {t(locale, 'posts.readMore')}
      </Link>

      <section className="mt-8">
        <h2 className="mb-4 text-[1.25rem]">{t(locale, 'home.works')}</h2>
        <ShowCase works={works} />
      </section>
    </main>
  )
}
