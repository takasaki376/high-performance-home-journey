import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
  description: '「私が高性能住宅を選ぶまで」のプライバシーポリシーです。',
}

export default function PrivacyPolicyPage() {
  const lastUpdated = '2026年12月31日'

  return (
    <div className="mx-auto max-w-3xl py-8">
      <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
        プライバシーポリシー
      </h1>
      <p className="mb-10 text-sm text-gray-400">最終更新日: {lastUpdated}</p>

      <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
        <section>
          <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
            個人情報の収集について
          </h2>
          <p className="leading-relaxed text-gray-700 dark:text-gray-300">
            当ブログ「私が高性能住宅を選ぶまで」では、お問い合わせフォーム（Googleフォーム）で、お名前、メールアドレス、件名、お問い合わせ内容を収集します。これらの情報は、お問い合わせへの対応のためにのみ使用し、本人の同意がある場合や法令に基づく場合を除き、第三者に提供しません。コメント機能は設けていません。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
            アクセス解析ツールについて
          </h2>
          <p className="leading-relaxed text-gray-700 dark:text-gray-300">
            当ブログでは、サイトの利用状況を把握するためにアクセス解析ツールを使用する場合があります。これらのツールはCookieを使用してデータを収集しますが、個人を特定する情報は含まれません。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">広告について</h2>
          <p className="leading-relaxed text-gray-700 dark:text-gray-300">
            当ブログでは、Google
            AdSenseなどの第三者配信の広告サービスを利用する場合があります。Googleを含む第三者配信事業者は、Cookieを使用して、ユーザーが当ブログや他のウェブサイトに過去にアクセスした際の情報に基づいた広告を配信します。Googleが広告Cookieを使用することにより、ユーザーが当ブログや他のサイトにアクセスした際の情報に基づいて、Googleやそのパートナーが適切な広告をユーザーに表示できます。ユーザーは、Googleの広告設定（https://adssettings.google.com/）でパーソナライズ広告を無効にできます。また、第三者配信事業者のCookieを無効にする方法については、各事業者のウェブサイトをご確認ください。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">免責事項</h2>
          <p className="leading-relaxed text-gray-700 dark:text-gray-300">
            当ブログの情報は筆者個人の調査・見解に基づくものです。掲載内容の正確性・完全性を保証するものではありません。掲載情報を利用した結果生じたいかなる損害についても、当ブログは責任を負いかねます。住宅購入・資金計画などの重要な意思決定の際は、必ず専門家にご相談ください。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
            著作権について
          </h2>
          <p className="leading-relaxed text-gray-700 dark:text-gray-300">
            当ブログの文章・画像等のコンテンツの無断転載・複製を禁じます。引用の際は出典を明記してください。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
            プライバシーポリシーの変更について
          </h2>
          <p className="leading-relaxed text-gray-700 dark:text-gray-300">
            当ブログは、必要に応じてプライバシーポリシーを変更することがあります。変更後のポリシーは、本ページに掲載した時点から効力を生じるものとします。
          </p>
        </section>
      </div>
    </div>
  )
}
