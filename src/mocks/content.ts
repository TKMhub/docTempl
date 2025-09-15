import type { Route } from 'next'

export type Doc = {
  id: string; // slug互換
  section: string; // "frontend" 等
  title: string;
  subtitle?: string;
  author: string;
  updatedAt: string; // ISO
  tags: string[];
  relatedIds?: string[]; // 関連記事
  bodyMd: string; // Markdown
};

export const docs: Doc[] = [
  {
    id: 'landing-intro',
    section: 'landing',
    title: 'Simpro へようこそ',
    subtitle: '公式ドキュメント風 UI テンプレート',
    author: 'Simpro Team',
    updatedAt: '2025-01-01T00:00:00.000Z',
    tags: ['intro', 'template'],
    bodyMd: `
# ようこそ

docTempl は、ガイドライン風の文章表示に特化した UI テンプレートです。Next.js + TypeScript + Tailwind CSS で構築され、テーマ切替・検索・目次などの基本機能を備えます。

## 特徴
- OS 追従 + 手動トグルのテーマ
- フロント内検索 (モック)
- シンプルな TOC とパンくず

## はじめる
Guidelines セクションから UI を確認しましょう。
    `.trim(),
  },
  {
    id: 'guidelines-index',
    section: 'guidelines',
    title: 'ガイドライン',
    author: 'Simpro Team',
    updatedAt: '2025-01-10T00:00:00.000Z',
    tags: ['guidelines'],
    bodyMd: `
# ガイドライン一覧

ここでは各カテゴリの設計指針と UI サンプルを紹介します。

## Frontend
コンポーネント、スタイル、アクセシビリティ、モーションの基本方針。
    `.trim(),
  },
  {
    id: 'frontend/page1',
    section: 'frontend',
    title: 'フロントエンド基本方針',
    subtitle: 'コンポーネント化とテーマ設計',
    author: 'Simpro Team',
    updatedAt: '2025-01-20T00:00:00.000Z',
    tags: ['frontend', 'components', 'theme'],
    relatedIds: [],
    bodyMd: `
# フロントエンド基本方針

本ページでは、コンポーネント設計、テーマ切替、アクセシビリティの要点を紹介します。

## コンポーネント原則
- UI は小さな部品へ分割
- Props 駆動で配置替え

### 配置替え例
Props \`direction="row|col"\` を切替。

## テーマ切替
OS 追従 + 手動トグル、選択は localStorage に保存します。

## コード例
\`\`\`ts
export const hello = (name: string) => \`Hello \${name}\`;
\`\`\`

> 参考: 本文はモックの Markdown を簡易レンダラで表示します。
    `.trim(),
  },
];

export const navTree = [
  {
    id: 'guidelines',
    title: 'Guidelines',
    children: [
      { id: 'frontend', title: 'Frontend', children: [
        { id: 'frontend/page1', title: '基本方針' },
      ]},
    ],
  },
];

export const footerLinks: {
  links: { label: string; href: Route }[]
  social: { label: string; href: string }[]
  copyright: string
} = {
  links: [
    { label: 'Guidelines', href: '/guidelines' },
  ],
  social: [
    // 空にすると非表示
    // { label: 'X', href: 'https://x.com/' },
  ],
  copyright: '© 2025 Simpro',
};
