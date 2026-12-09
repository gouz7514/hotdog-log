import dayjs from 'dayjs'
import { ReactNode } from 'react'

import { Divider } from '@/components/Atom'
import { MarkdownBody } from '@/components/Molecule'

interface MarkdownLayoutProps {
  title: string
  children: ReactNode
  // 본문 아래에 붙는 영역 (이전/다음 글 등)
  footer?: ReactNode
  date?: string
}

export function MarkdownLayout({
  title,
  children,
  footer,
  date,
}: MarkdownLayoutProps) {
  return (
    <div className="page-container">
      <div className="mt-2 flex items-center justify-between">
        {date && (
          <div className="text-[0.9rem] font-normal brightness-60">
            {dayjs(date).format('YYYY.MM.DD')}
          </div>
        )}
      </div>
      <h2 className="mt-1">{title}</h2>
      <Divider />

      <MarkdownBody>{children}</MarkdownBody>
      {footer}
    </div>
  )
}
