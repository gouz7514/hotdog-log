import { ExternalLink } from '@/components/Atom'
import { WorkThumbnail } from '@/components/Molecule'
import { WorkItem } from '@/types/types'

interface ShowCaseProps {
  works: WorkItem[]
}

export function ShowCase({ works }: ShowCaseProps) {
  return (
    <ul className="flex flex-col gap-3">
      {works.map(({ id, title, summary, image, links }) => (
        <li key={id} className="rounded-xl border border-border p-4">
          <div className="flex items-center gap-3">
            <WorkThumbnail
              title={title}
              image={image}
              className="w-14 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h3 className="text-[1.1rem] font-bold">{title}</h3>
              <p className="mt-0.5 text-[0.9rem] break-keep text-gray">
                {summary}
              </p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {links.map(({ label, url }) => (
              <ExternalLink
                key={url}
                href={url}
                className="rounded-full bg-font px-4 py-2 text-[0.85rem] font-bold text-background transition-opacity hover:opacity-80"
              >
                {label} ↗
              </ExternalLink>
            ))}
          </div>
        </li>
      ))}
    </ul>
  )
}
