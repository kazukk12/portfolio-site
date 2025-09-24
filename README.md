# Portfolio Site

副業案件獲得を目指すポートフォリオサイト

## 🎯 概要

**Maximize your options** をテーマに、副業案件獲得を目的としたポートフォリオサイトです。

## 🚀 技術スタック

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Animation**: Framer Motion
- **Content**: MDX + gray-matter
- **Code Quality**: ESLint + Prettier
- **Deployment**: Vercel

## 📁 プロジェクト構成

```
src/
├── app/                    # App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── works/             # Works showcase
│   ├── blog/              # Blog system
│   └── contact/           # Contact page
├── components/            # Reusable components
│   └── layout/           # Layout components
├── content/              # MDX content
│   └── blog/            # Blog posts
├── lib/                 # Utility functions
└── types/              # TypeScript types
```

## 🛠 開発環境のセットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

### 3. ブラウザでアクセス

[http://localhost:3000](http://localhost:3000) を開く

## 📝 利用可能なコマンド

### 開発
```bash
npm run dev          # 開発サーバー起動
npm run build        # プロダクション ビルド
npm run start        # プロダクション サーバー起動
```

### コード品質
```bash
npm run lint         # ESLint実行
npm run lint:fix     # ESLint自動修正
npm run format       # Prettier実行
npm run format:check # Prettier チェック
npm run type-check   # TypeScript型チェック
```

## 📄 ページ構成

### `/` - トップページ
- ヒーローセクション（「Maximize your options」）
- 強みの紹介
- 最新ブログ記事
- CTA（X DMへの誘導）

### `/about` - プロフィール
- 経歴・プロフィール
- スキル一覧
- 稼働条件
- 趣味・興味

### `/works` - 実績
- プロジェクトテンプレート（公開準備中）
- 技術スタック
- ブログ記事での補完

### `/blog` - ブログ
- MDXベースの技術記事
- タグ・日付での分類
- RSS配信

### `/contact` - お問い合わせ
- X DMへの自動リダイレクト
- お問い合わせ方法の案内
- FAQ

## 📖 ブログ記事の追加

### 1. MDXファイルの作成

`src/content/blog/` に `.mdx` ファイルを作成

```markdown
---
title: "記事タイトル"
date: "2024-01-15"
excerpt: "記事の概要"
tags: ["Next.js", "TypeScript"]
published: true
---

# 記事の内容

MDXでコンテンツを記述
```

### 2. 自動で反映

- ブログページに自動で表示
- RSS フィードに追加
- サイトマップに追加

## 🔧 カスタマイズ

### 1. 個人情報の更新

以下のファイルで情報を更新：

- `src/app/layout.tsx` - メタデータ
- `src/lib/seo.ts` - SEO設定
- `src/app/contact/page.tsx` - SNSリンク

### 2. デザインの調整

- `tailwind.config.ts` - Tailwind設定
- `src/app/globals.css` - グローバルスタイル

### 3. アニメーションの調整

- Framer Motionコンポーネントで`initial`、`animate`、`transition`を調整

## 📦 デプロイ

### Vercel（推奨）

1. GitHubリポジトリと連携
2. 自動デプロイ設定
3. 環境変数設定（必要に応じて）

### 環境変数

必要に応じて以下を設定：

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 📋 TODO

- [ ] 実際のプロジェクト公開
- [ ] ブログ記事の充実
- [ ] OGP画像の生成
- [ ] Analytics設定
- [ ] パフォーマンス最適化

## 📞 お問い合わせ

プロジェクトに関するご質問は、[X (Twitter)](https://x.com/your_twitter_handle) のDMでお気軽にお問い合わせください。

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
