import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'お問い合わせ',
  description: '「私が高性能住宅を選ぶまで」へのお問い合わせページです。',
}

const contactFormUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLScv8Nd9kv3DZUofK_CvT7cmL2ChwoEB5W4DKFU4BWHdgxCNtA/viewform'

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl py-8">
      <h1 className="mb-6 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
        お問い合わせ
      </h1>
      <div className="space-y-6 leading-relaxed text-gray-700 dark:text-gray-300">
        <p>
          記事内容への質問や訂正のご指摘などがありましたら、Googleフォームからお送りください。内容によっては返信できない場合があります。
        </p>
        <p>
          送信いただいた内容とメールアドレスは、お問い合わせへの対応のためにのみ使用します。詳しくはプライバシーポリシーをご確認ください。
        </p>
        <p>
          <a
            href={contactFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-md bg-gray-900 px-5 py-3 font-semibold text-white transition hover:bg-gray-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-white"
          >
            お問い合わせフォームを開く
          </a>
        </p>
      </div>
    </div>
  )
}
