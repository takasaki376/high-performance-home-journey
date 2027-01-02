export type Category =
  | '家づくり全体像'
  | '私の住まい選び'
  | '住宅性能'
  | '修繕費と維持費'
  | '資金計画'
  | 'WELLNEST HOME'
  | '電気代と温湿度の記録'

export type Tag =
  | '修繕費'
  | '管理費'
  | '両手取引'
  | '擁壁'
  | '高低差'
  | '契約書'
  | '断熱'
  | '気密'
  | 'UA値'
  | 'BEI'
  | '資産価値'
  | '外壁'
  | '屋根'
  | 'メンテナンス'
  | '高性能住宅'
  | '太陽光発電'
  | '電気代'

export const allTags: Tag[] = [
  '修繕費',
  '管理費',
  '両手取引',
  '擁壁',
  '高低差',
  '契約書',
  '断熱',
  '気密',
  'UA値',
  'BEI',
  '資産価値',
  '外壁',
  '屋根',
  'メンテナンス',
  '高性能住宅',
  '太陽光発電',
  '電気代',
]

/** Serializable summary of a published MDX post, safe to pass to client components. */
export interface PostSummary {
  slug: string
  title: string
  summary: string
  coverImage?: string
  date: string
  lastmod?: string
  category: string
  tags: string[]
  featured: boolean
  readingTime: number // minutes, rounded up
}

export interface CategoryInfo {
  slug: string
  label: Category
  description: string
  count?: number
}

export interface Profile {
  name: string
  displayName: string
  bio: string
  longBio: string
  github?: string
}
