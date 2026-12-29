import Link from './Link'
import { profile } from '@/data/blog-data/profile'

export default function ProfileCard() {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
      <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{profile.bio}</p>
      <Link
        href="/about"
        className="text-primary-500 hover:text-primary-600 mt-4 inline-block text-sm font-medium"
      >
        プロフィール詳細 →
      </Link>
    </div>
  )
}
