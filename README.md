# docTempl (v1.1 MVP)

公式ドキュメント風の文章表示サイトの共通Webデザイン・UIテンプレート。

- Stack: Next.js + TypeScript + Tailwind CSS
- Scope: フロントエンドのみ（SSR/認証/CMSなし）
- Theme: Light / Gray（OS追従 + 手動トグル、LS保持）
- Search: フロント内簡易検索（モック） Cmd/Ctrl+K
- Layout: PC 左サイドバー / 中央本文（max-w 800）/ 右 TOC

## セットアップ

1. Node 18+ を準備
2. 依存インストール（任意のパッケージマネージャ）

```
pnpm i # もしくは npm i / yarn
pnpm dev
```

ブラウザで http://localhost:3000 を開く。

## フォルダ構成

```
src/
  app/(routes)
    page.tsx                # ランディング
    guidelines/page.tsx     # 章トップ
    guidelines/frontend/page1/page.tsx
  components/
    common/Header.tsx Footer.tsx SidebarNav.tsx Breadcrumbs.tsx TOC.tsx ThemeToggle.tsx
    search/SearchDialog.tsx
    content/Prose.tsx CodeBlock.tsx Callout.tsx Tag.tsx RelatedPosts.tsx
    hero/Hero.tsx PillList.tsx StatBadge.tsx
  config/theme.ts layout.ts
  mocks/content.ts
  lib/scroll.ts theme.ts search.ts toc.ts
  styles/globals.css
```

## 設定

- `src/config/theme.ts`: 角丸/影/フォントなどのトークン
- `src/config/layout.ts`: 幅/余白/ブレークポイント
- `src/styles/globals.css`: CSS 変数（`data-theme=light|gray`）

## 環境変数

- `NEXT_PUBLIC_SEARCH_INDEX=pagefind|lunr`（MVPは未使用／将来拡張）
- `NEXT_PUBLIC_BRAND=simpro`（ヘッダロゴ表記）

`.env.local` に設定し、再起動で反映。

## モックデータ

- `src/mocks/content.ts` に `Doc` 型と初期データを収録
- 差し替えは当該ファイルのみで完結

## 操作

- テーマ切替: ヘッダー右上（OS追従 + 手動トグル）
- 検索: Cmd/Ctrl+K でモーダル。矢印で選択、Enterで遷移
- TOC: H2/H3 の現在地を IntersectionObserver で追従
- ヘッダー: 下スクロールで隠れ、上スクロールで再表示

## 備考

- Markdownは簡易レンダラ（H1–H4, p, ul/ol, code, blockquote, hr, link）
- シンタックスハイライトは未実装（コピー機能のみ）
- 将来: MDX/CMS/Algolia/SEO 等の追加を想定

