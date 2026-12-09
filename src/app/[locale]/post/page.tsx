import { PostList } from '@/components/Molecule'
import { pageMetadata } from '@/lib/metadata'
import { getAllPostData } from '@/lib/posts'
import { groupPostsBySeries } from '@/lib/series'
import { toLocale } from '@/lib/translations'

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/post'>) {
  const locale = toLocale((await params).locale)
  return pageMetadata({ locale, path: '/post' })
}

export default async function Posts({ params }: PageProps<'/[locale]/post'>) {
  const locale = toLocale((await params).locale)

  return (
    <div className="page-container mb-10 text-[0.9rem] sm:text-base">
      <PostList
        items={groupPostsBySeries(getAllPostData(locale))}
        locale={locale}
      />
    </div>
  )
}
