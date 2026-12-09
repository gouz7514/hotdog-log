import { PostList } from '@/components/Molecule'
import { pageMetadata } from '@/lib/metadata'
import { getAllPostData } from '@/lib/posts'
import { toLocale } from '@/lib/translations'

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/blog'>) {
  const locale = toLocale((await params).locale)
  return pageMetadata({ locale, path: '/blog' })
}

export default async function Blog({ params }: PageProps<'/[locale]/blog'>) {
  const locale = toLocale((await params).locale)

  return (
    <div className="page-container mb-10 font-mono text-[0.9rem] sm:text-base">
      <PostList posts={getAllPostData(locale)} locale={locale} />
    </div>
  )
}
