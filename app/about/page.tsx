import { Metadata } from 'next'
import Link from '@/components/Link'
import { profile } from '@/data/blog-data/profile'
import { categories } from '@/data/blog-data/categories'

export const metadata: Metadata = {
  title: 'このブログについて',
  description:
    '「私が高性能住宅を選ぶまで」のブログコンセプト、発信テーマ、筆者プロフィールについて説明します。',
}

const READING_ORDER = [
  { step: 1, title: '家づくりの全体像と意思決定の順序', href: '/posts/home-building-overall-picture/', desc: '家づくりで決めた順番と全体像' },
  { step: 2, title: '賃貸vs持ち家、家賃と同じ支払いで家を持てるのか', href: '/posts/rent-vs-own/', desc: '家賃と同じ支払いで得られる価値を考えた' },
  { step: 3, title: 'マンションvs戸建て、どう考えればいいか', href: '/posts/mansion-vs-kodate-how-to-decide/', desc: '管理費、修繕、自分でコントロールできる範囲を比べた' },
  { step: 4, title: '40年間のコスト試算、賃貸・マンション・戸建てを比べた', href: '/posts/cost-simulation-40-years/', desc: '当時検討していた選択肢を40年で試算した' },
  { step: 5, title: '戸建ての新築と中古、何を基準に選ぶか', href: '/posts/shinchiku-vs-chuko-thinking/', desc: '気密性能が分からない中古を選ばなかった理由' },
  { step: 6, title: 'ローコスト住宅と高性能住宅、トータルコストでは大差ない', href: '/posts/low-cost-vs-high-performance/', desc: 'イニシャルコストとランニングコストで比べた' },
  { step: 7, title: '住宅会社選び、快適性と40年後の建物価値を考えた', href: '/posts/housing-company-selection/', desc: '最終候補2社から選んだ理由とリスク' },
  { step: 8, title: '住宅ローンの銀行選び、金利だけでなく実際に進められるかで決めた', href: '/posts/housing-loan-bank-selection/', desc: '5行を比べ、実際に手続きを進められる銀行を選んだ' },
  { step: 9, title: '土地選びは、仲介に入ってもらう人を先に決める', href: '/posts/ryote-torihiki-risk/', desc: '仲介の立場と、土地購入で実際に助けられたこと' },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl py-8">
      {/* Title */}
      <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
        このブログについて
      </h1>
      <p className="mb-10 text-gray-500 dark:text-gray-400">
        「私が高性能住宅を選ぶまで」のコンセプトと筆者について
      </p>

      {/* Concept */}
      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-gray-100">
          ブログのコンセプト
        </h2>
        <div className="rounded-xl border border-gray-100 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-900">
          <p className="mb-4 leading-relaxed text-gray-700 dark:text-gray-300">
            このブログは、家づくりの意思決定プロセスと、高性能住宅に住んでからの実測を数字で整理して発信することを目的としています。
          </p>
          <p className="mb-4 leading-relaxed text-gray-700 dark:text-gray-300">
            賃貸か持ち家か、マンションか戸建てか、新築か中古か、ローコストか高性能かという選択から、住宅会社、住宅ローンの銀行、土地を決めるまでの検討プロセスをドキュメント化しています。現在は実際に高性能住宅に暮らし、室温・湿度・暖房の運用を記録しながら、住んで分かったことも発信しています。
          </p>
          <p className="leading-relaxed text-gray-700 dark:text-gray-300">
            単なる主観的な日記ではなく、ファクトとロジックで意思決定を整理する、知的な比較ブログを目指しています。
          </p>
        </div>
      </section>

      {/* Target readers */}
      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-gray-100">
          こんな方に読んでほしい
        </h2>
        <ul className="space-y-3">
          {[
            'これから家づくりを始める方',
            'マンションか戸建てか迷っている方',
            '新築か中古かで悩んでいる方',
            '住宅性能（断熱・気密）に興味のある方',
            '高性能住宅メーカーを検討している方',
            '住宅購入を感情ではなくロジックで決めたい方',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
              <span className="text-primary-500 mt-1">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Themes */}
      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-gray-100">発信テーマ</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/posts?category=${encodeURIComponent(cat.label)}`}
              className="rounded-lg border border-gray-100 p-4 transition hover:border-gray-300 hover:shadow-sm dark:border-gray-800 dark:hover:border-gray-600"
            >
              <p className="font-medium text-gray-900 dark:text-gray-100">{cat.label}</p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Reading order */}
      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-gray-100">
          読む順番のおすすめ
        </h2>
        <ol className="space-y-4">
          {READING_ORDER.map((item) => (
            <li key={item.step} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-white dark:bg-gray-100 dark:text-gray-900">
                {item.step}
              </span>
              <div>
                <Link
                  href={item.href}
                  className="hover:text-primary-600 dark:hover:text-primary-400 font-medium text-gray-900 transition dark:text-gray-100"
                >
                  {item.title}
                </Link>
                <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Profile */}
      <section className="mb-12">
        <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-gray-100">
          筆者プロフィール
        </h2>
        <div className="rounded-xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <p className="leading-relaxed whitespace-pre-line text-gray-700 dark:text-gray-300">
            {profile.longBio}
          </p>
        </div>
      </section>

      {/* CTA */}
      <div className="text-center">
        <Link
          href="/posts"
          className="inline-flex items-center rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-300"
        >
          記事一覧を読む →
        </Link>
      </div>
    </div>
  )
}
