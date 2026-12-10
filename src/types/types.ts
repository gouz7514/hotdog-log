export interface IconProps {
  className?: string
}

export interface Post {
  id: string
  title: string
  summary: string
  tags: string[]
  date: string
  series?: string
}

export const workCategories = ['web', 'app', 'etc'] as const

export type WorkCategory = (typeof workCategories)[number]

export interface WorkItem {
  id: string
  title: string
  summary: string
  category: WorkCategory
  image?: string
  links: Array<{ label: string; url: string }>
  date: string
}
