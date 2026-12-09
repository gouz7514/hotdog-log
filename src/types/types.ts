export interface IconProps {
  className?: string
}

export interface Post {
  id: string
  title: string
  summary: string
  tags: string[]
  date: string
  // 같은 값을 가진 글끼리 시리즈로 묶인다 (편 순서는 date 오름차순)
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
