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
        <li key={id} className="flex items-start gap-3">
          <WorkThumbnail
            title={title}
            image={image}
            className="w-14 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h3 className="text-[1.1rem] font-bold">
              {links[0] ? (
                <ExternalLink href={links[0].url} className="underline">
                  {title} ↗
                </ExternalLink>
              ) : (
                title
              )}
            </h3>
            <p className="mt-0.5 text-[0.9rem] break-keep text-gray">
              {summary}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
