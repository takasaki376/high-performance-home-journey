# 私が高性能住宅を選ぶまで

マンションvs戸建て、新築vs中古、建売vs注文住宅、土地選び、住宅性能まで、
家づくりの意思決定プロセスを整理する個人ブログです。

- フレームワーク: Next.js (App Router) / React / Tailwind CSS
- 記事: `data/blog/*.mdx`（ContentLayer2 で静的生成）
- デプロイ先: Vercel（予定）

## 開発

パッケージマネージャーは bun です。バージョンは `mise.toml` で固定しています。

```bash
mise install  # bun を導入（初回のみ）
bun install
bun run dev      # 開発サーバー
bun run build    # 本番ビルド（RSS生成含む）
bun run lint     # ESLint
bun run typecheck
```

## 記事の書き方

`data/blog/` に `<slug>.mdx` を置くと、`/posts/<slug>` として公開されます。

```mdx
---
title: '記事タイトル'
date: '2026-12-22'
lastmod: '2026-12-25' # 任意
summary: '一覧や検索結果に表示される概要'
category: '住宅性能'
tags: ['断熱', '気密']
featured: false # おすすめ記事に載せる場合 true
draft: true # 公開するとき false にする
images: ['/static/images/example.jpg'] # 任意（カバー画像）
---

本文を Markdown / MDX で書きます。
```

- `category` は `data/blog-data/categories.ts` の9カテゴリのいずれか
- `tags` は `data/blog-data/types.ts` のタグ一覧から選ぶ
- `draft: true` の記事は一覧・詳細・sitemap・RSS・検索インデックスの
  どこにも表示されません。既存の下書き15件は記事計画の雛形です

## 公開

main ブランチを Vercel に接続してデプロイします。
サイトURLは `data/siteMetadata.js` の `siteUrl` で管理します。
