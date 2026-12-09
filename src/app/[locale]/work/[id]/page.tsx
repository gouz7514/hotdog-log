import { BackButton } from '@/components/Atom'
import { WorkDetail } from '@/components/Organism'
import { pageMetadata } from '@/lib/metadata'
import { locales, toLocale } from '@/lib/translations'
import { getAllWorkIds, getWorkItem } from '@/lib/work'

export const dynamicParams = false

export function generateStaticParams() {
  const ids = getAllWorkIds()
  return locales.flatMap(locale => ids.map(id => ({ locale, id })))
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/work/[id]'>) {
  const { locale, id } = await params
  const item = await getWorkItem(id, toLocale(locale))

  return pageMetadata({
    locale: toLocale(locale),
    path: `/work/${id}`,
    title: item.title,
    description: item.summary,
  })
}

export default async function WorkDetailPage({
  params,
}: PageProps<'/[locale]/work/[id]'>) {
  const { locale, id } = await params
  const item = await getWorkItem(id, toLocale(locale))

  return (
    <div className="page-container mb-10">
      <BackButton />
      <div className="mt-4">
        <WorkDetail item={item} />
      </div>
    </div>
  )
}
