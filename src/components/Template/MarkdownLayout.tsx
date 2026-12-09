import dayjs from 'dayjs'

import { BackButton } from '@/components/Atom'
import { MarkdownBody } from '@/components/Molecule'

interface MarkdownLayoutProps {
  title: string
  innerHtml: string
  date?: string
}

export function MarkdownLayout({
  title,
  innerHtml,
  date,
}: MarkdownLayoutProps) {
  return (
    <div className="page-container">
      <BackButton />
      <div className="mt-2 flex items-center justify-between">
        {date && (
          <div className="text-[0.9rem] font-normal brightness-60">
            {dayjs(date).format('YYYY.MM.DD')}
          </div>
        )}
      </div>
      <h2 className="mt-1">{title}</h2>

      <MarkdownBody html={innerHtml} />
    </div>
  )
}
