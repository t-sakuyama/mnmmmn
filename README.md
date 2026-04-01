# 行政書士向け 事件簿管理アプリ（MVP）

行政書士業務の案件（事件）をローカル環境で管理するための MVP です。  
一覧で検索・状態管理・期限確認をしやすくすることを目的にしています。

## 技術スタック
- Next.js (App Router)
- TypeScript
- Prisma
- SQLite
- Tailwind CSS

## 必要な Node.js バージョン
- **Node.js 20.11.0 以上**

## セットアップ手順
```bash
npm install
cp .env.example .env
```

## Prisma の実行手順
```bash
npm run prisma:generate
npm run prisma:migrate
```

## seed 実行手順（ダミーデータ投入）
```bash
npm run prisma:seed
```

## 開発サーバー起動
```bash
npm run dev
```

ブラウザで以下を開いてください。
- http://localhost:3000

## SQLite ファイルの場所
- `prisma/dev.db`

## 実装済み機能（MVP）
- 事件一覧表示
  - 事件番号 / 依頼者名 / 業務区分 / ステータス / 受任日 / 提出期限 / 完了予定日 / 担当者 / 報酬額
  - キーワード検索（依頼者名・事件番号・メモ）
  - 業務区分フィルタ
  - ステータスフィルタ
  - 期限超過（赤）・期限接近（黄）・完了系（緑）の視覚区別
- 事件新規登録
- 事件詳細
  - 編集
  - 削除
  - ステータス変更
  - 必要書類の取得済み更新
- 必要書類チェックリスト管理
- 一覧データのCSV出力

## ディレクトリ構成（主要部分）
```text
.
├── app
│   ├── api/cases/export/route.ts
│   ├── cases/new/page.tsx
│   ├── cases/[id]/page.tsx
│   ├── cases/[id]/edit/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components
│   ├── CaseForm.tsx
│   ├── DeleteCaseButton.tsx
│   ├── DocumentChecklist.tsx
│   └── StatusUpdateForm.tsx
├── lib
│   ├── actions.ts
│   ├── caseValidation.ts
│   ├── constants.ts
│   ├── format.ts
│   └── prisma.ts
├── prisma
│   ├── schema.prisma
│   └── seed.ts
└── README.md
```

## 今後の拡張候補
- 顧客台帳の分離
- 案件ごとのファイル添付
- 期限通知
- ログイン機能
- 請求管理
- PDF出力
- 業務区分ごとのテンプレート化
