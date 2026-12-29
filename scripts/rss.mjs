import { writeFileSync } from 'fs'
import { escape } from 'pliny/utils/htmlEscaper.js'
import siteMetadata from '../data/siteMetadata.js'
import { allBlogs } from '../.contentlayer/generated/index.mjs'

const outputFolder = process.env.EXPORT ? 'out' : 'public'

const generateRssItem = (config, post) => `
  <item>
    <guid>${config.siteUrl}/posts/${post.slug}</guid>
    <title>${escape(post.title)}</title>
    <link>${config.siteUrl}/posts/${post.slug}</link>
    ${post.summary ? `<description>${escape(post.summary)}</description>` : ''}
    <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    ${post.category ? `<category>${escape(post.category)}</category>` : ''}
    ${(post.tags ?? []).map((t) => `<category>${escape(t)}</category>`).join('')}
  </item>
`

const generateRss = (config, posts) => `
  <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
      <title>${escape(config.title)}</title>
      <link>${config.siteUrl}/posts</link>
      <description>${escape(config.description)}</description>
      <language>${config.language}</language>
      <lastBuildDate>${new Date(posts[0]?.date ?? Date.now()).toUTCString()}</lastBuildDate>
      <atom:link href="${config.siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
      ${posts.map((post) => generateRssItem(config, post)).join('')}
    </channel>
  </rss>
`

const rss = () => {
  const publishPosts = allBlogs
    .filter((post) => post.draft !== true)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  // Always write the feed so a stale feed with old routes cannot linger.
  writeFileSync(`./${outputFolder}/feed.xml`, generateRss(siteMetadata, publishPosts))
  console.log('RSS feed generated...')
}
export default rss
