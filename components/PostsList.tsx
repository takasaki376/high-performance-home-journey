'use client'

import { useSearchParams } from 'next/navigation'
import PostCard from './PostCard'
import SectionHeading from './SectionHeading'
import type { PostSummary } from '@/data/blog-data/types'

/**
 * Client-side filtering so that /posts itself stays statically generated.
 * The filter state lives in the URL query (?category=&tag=).
 */
export default function PostsList({ posts }: { posts: PostSummary[] }) {
  const searchParams = useSearchParams()
  const selectedCategory = searchParams.get('category') ?? ''
  const selectedTag = searchParams.get('tag') ?? ''

  const filteredPosts = posts.filter((post) => {
    if (selectedCategory && post.category !== selectedCategory) return false
    if (selectedTag && !post.tags.includes(selectedTag)) return false
    return true
  })

  const filterLabel =
    selectedCategory && selectedTag
      ? `${selectedCategory} × #${selectedTag}`
      : selectedCategory
        ? selectedCategory
        : selectedTag
          ? `#${selectedTag}`
          : null

  return (
    <>
      <SectionHeading
        title={filterLabel ? `${filterLabel} の記事` : '記事一覧'}
        subtitle={`${filteredPosts.length}件の記事`}
      />
      {filteredPosts.length === 0 ? (
        <div className="rounded-xl border border-gray-100 bg-gray-50 p-12 text-center dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-500 dark:text-gray-400">該当する記事がありませんでした。</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {filteredPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </>
  )
}
