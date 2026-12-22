import { Metadata } from 'next'
import { Suspense } from 'react'
import FilterPanel from '@/components/FilterPanel'
import PostsList from '@/components/PostsList'
import Sidebar from '@/components/Sidebar'
import { categories } from '@/data/blog-data/categories'
import { allTags } from '@/data/blog-data/types'
import { getPublishedPostSummaries } from '@/lib/posts'

export const metadata: Metadata = {
  title: '記事一覧',
  description:
    '家づくりの意思決定プロセスに関するすべての記事を掲載しています。カテゴリやタグで絞り込んで読みたい記事を見つけてください。',
}

export default function PostsPage() {
  const posts = getPublishedPostSummaries()
  const categoryLabels = categories.map((cat) => cat.label)

  return (
    <div className="py-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <div className="mb-6 lg:hidden">
            <Suspense fallback={null}>
              <FilterPanel categories={categoryLabels} tags={allTags} />
            </Suspense>
          </div>
          <Suspense fallback={null}>
            <PostsList posts={posts} />
          </Suspense>
        </div>

        <div className="hidden space-y-8 lg:block">
          <Suspense fallback={null}>
            <FilterPanel categories={categoryLabels} tags={allTags} />
          </Suspense>
          <Sidebar />
        </div>
      </div>
    </div>
  )
}
