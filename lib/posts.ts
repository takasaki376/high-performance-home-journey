import { allBlogs } from 'contentlayer/generated'
import type { Blog } from 'contentlayer/generated'
import type { PostSummary } from '@/data/blog-data/types'

function coverImage(post: Blog): string | undefined {
  if (Array.isArray(post.images) && post.images.length > 0) return post.images[0]
  if (typeof post.images === 'string') return post.images
  return undefined
}

export function toPostSummary(post: Blog): PostSummary {
  return {
    slug: post.slug,
    title: post.title,
    summary: post.summary ?? '',
    coverImage: coverImage(post),
    date: post.date,
    lastmod: post.lastmod,
    category: post.category,
    tags: post.tags ?? [],
    featured: post.featured ?? false,
    readingTime: Math.max(1, Math.ceil(post.readingTime?.minutes ?? 1)),
  }
}

/** Published posts, newest first. Drafts are included only in development. */
export function getPublishedPosts(): Blog[] {
  return allBlogs
    .filter((post) => process.env.NODE_ENV === 'development' || post.draft !== true)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPublishedPostSummaries(): PostSummary[] {
  return getPublishedPosts().map(toPostSummary)
}

export function getFeaturedPosts(): PostSummary[] {
  return getPublishedPostSummaries().filter((post) => post.featured)
}

export function getLatestPosts(count = 4): PostSummary[] {
  return getPublishedPostSummaries().slice(0, count)
}

export function getPublishedPostBySlug(slug: string): Blog | undefined {
  return getPublishedPosts().find((post) => post.slug === slug)
}

export function getRelatedPosts(post: Blog, count = 3): PostSummary[] {
  const tags = new Set(post.tags ?? [])
  return getPublishedPosts()
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      candidate,
      score:
        (candidate.category === post.category ? 2 : 0) +
        (candidate.tags ?? []).filter((tag) => tags.has(tag)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(({ candidate }) => toPostSummary(candidate))
}
