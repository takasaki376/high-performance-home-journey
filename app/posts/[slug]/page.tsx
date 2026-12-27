import '@/css/prism.css'
import 'katex/dist/katex.css'

import { Metadata } from 'next'
import NextImage from 'next/image'
import { notFound } from 'next/navigation'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import Breadcrumb from '@/components/Breadcrumb'
import { components } from '@/components/MDXComponents'
import PostCard from '@/components/PostCard'
import Sidebar from '@/components/Sidebar'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import { getPublishedPostBySlug, getPublishedPosts, getRelatedPosts } from '@/lib/posts'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

// Only published posts are generated; drafts and unknown slugs return 404.
export const dynamicParams = false

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPublishedPostBySlug(slug)
  if (!post) return {}
  const images =
    Array.isArray(post.images) && post.images.length > 0 ? post.images : [siteMetadata.socialBanner]
  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: post.canonicalUrl ?? `${siteMetadata.siteUrl}/posts/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.summary,
      siteName: siteMetadata.title,
      locale: 'ja_JP',
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.lastmod || post.date,
      url: `${siteMetadata.siteUrl}/posts/${post.slug}`,
      images,
      authors: [siteMetadata.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
      images,
    },
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = getPublishedPostBySlug(slug)
  if (!post) notFound()

  const relatedPosts = getRelatedPosts(post, 3)
  const coverImage =
    Array.isArray(post.images) && post.images.length > 0 ? post.images[0] : undefined
  const readingTime = Math.max(1, Math.ceil(post.readingTime?.minutes ?? 1))

  const publishedDate = new Date(post.date).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const updatedDate = post.lastmod
    ? new Date(post.lastmod).toLocaleDateString('ja-JP', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  return (
    <div className="py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(post.structuredData) }}
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <Breadcrumb
            items={[
              { label: 'ホーム', href: '/' },
              { label: '記事一覧', href: '/posts' },
              {
                label: post.category,
                href: `/posts?category=${encodeURIComponent(post.category)}`,
              },
              { label: post.title },
            ]}
          />

          <article>
            {coverImage && (
              <div className="relative mb-8 h-64 w-full overflow-hidden rounded-xl sm:h-80 md:h-96">
                <NextImage
                  src={coverImage}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 70vw"
                  priority
                />
              </div>
            )}

            <div className="mb-4 flex flex-wrap items-center gap-3">
              <Link
                href={`/posts?category=${encodeURIComponent(post.category)}`}
                className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 transition hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                {post.category}
              </Link>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <time dateTime={post.date}>公開: {publishedDate}</time>
                {updatedDate && <time dateTime={post.lastmod}>更新: {updatedDate}</time>}
                <span>{readingTime}分で読める</span>
              </div>
            </div>

            <h1 className="mb-6 text-2xl leading-tight font-extrabold tracking-tight text-gray-900 sm:text-3xl dark:text-gray-100">
              {post.title}
            </h1>

            <div className="mb-8 flex flex-wrap gap-2">
              {(post.tags ?? []).map((tag) => (
                <Link
                  key={tag}
                  href={`/posts?tag=${encodeURIComponent(tag)}`}
                  className="rounded bg-gray-50 px-2 py-1 text-xs text-gray-500 transition hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                >
                  #{tag}
                </Link>
              ))}
            </div>

            <div className="prose prose-gray dark:prose-invert max-w-none">
              <MDXLayoutRenderer code={post.body.code} components={components} toc={post.toc} />
            </div>
          </article>

          {relatedPosts.length > 0 && (
            <section className="mt-12 border-t border-gray-100 pt-10 dark:border-gray-800">
              <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-gray-100">関連記事</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((related) => (
                  <PostCard key={related.slug} post={related} />
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="hidden lg:block">
          <Sidebar />
        </div>
      </div>
    </div>
  )
}
