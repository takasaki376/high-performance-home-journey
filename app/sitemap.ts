import { MetadataRoute } from 'next'
import siteMetadata from '@/data/siteMetadata'
import { getPublishedPosts } from '@/lib/posts'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteMetadata.siteUrl

  const postRoutes = getPublishedPosts().map((post) => ({
    url: `${siteUrl}/posts/${post.slug}/`,
    lastModified: post.lastmod || post.date,
  }))

  const routes = ['', 'posts', 'about', 'privacy-policy'].map((route) => ({
    url: route ? `${siteUrl}/${route}/` : `${siteUrl}/`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes, ...postRoutes]
}
