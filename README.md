# philosophy_quotes

哲学者の名言をランダムに表示するシンプルな Web アプリ。

- 実在の哲学者の名言を表示し、著者名を併記
- ハッシュ `#番号` で現在の名言を共有可能
- ボタン/キーボード操作で次へ・コピーに対応

## 概要
Vite + React + TypeScript で構築したフロントエンドのみのアプリです。開発サーバーで動作確認し、`dist/` を静的ホスティング（GitHub Pages など）に配置して公開できます。名言データは内蔵サンプルに加え、`public/quotes.json` を置くことで外部データに差し替え可能です。

## クイックスタート

前提: Node.js 18 以上 / npm

1. 依存関係をインストール: `npm install`
2. 開発サーバー起動: `npm run dev`
3. 表示された URL にアクセス（例: `http://localhost:5173`）

注意: 直接 `index.html` をファイルとして開いても動作しません（Vite によるモジュール解決が必要）。開発サーバー経由、もしくはビルド後の `dist/` を静的に配信してください。

## ビルド / プレビュー / デプロイ

- 本番ビルド: `npm run build`
- ローカルプレビュー: `npm run preview`
- デプロイ: 生成された `dist/` を任意の静的ホスティングに配置

## 操作

- 「次の言葉」: ランダムに別の名言を表示（キーボード: Space）
- 「コピー」: 現在の名言本文をクリップボードへ（キーボード: c）
- URL ハッシュ `#<番号>` で表示中の名言を保持・共有

## 名言データの差し替え

- 内蔵サンプル: `src/quotes.ts`（少数の正確なサンプル）
- 外部データで上書き: `public/quotes.json` を配置
  - 受け付けるキー: `text` もしくは `quote`（本文）, `author`（著者）
  - 形式: `[{ "text": "名言", "author": "哲学者名" }, ...]`
  - 例:
    ```json
    [
      { "text": "我思う、ゆえに我あり。", "author": "デカルト" },
      { "text": "変化以外に永遠なるものはない。", "author": "ヘラクレイトス" }
    ]
    ```
  - `npm run dev` / `npm run build` の成果物を配信する際、`public/quotes.json` が存在すれば起動時に自動で読み込み、内蔵サンプルを置き換えます。

出典・ライセンス、引用の正確性はご自身でご確認ください。

## 構成

- `index.html`: エントリ HTML（`/src/main.tsx` を読み込み）
- `styles.css`: 共通スタイル
- `src/main.tsx`: React エントリポイント
- `src/App.tsx`: 画面本体（ランダム表示・コピー・ショートカット）
- `src/quotes.ts`: 名言サンプル（`text`, `author`）
- `public/quotes.json`: 名言データの外部差し替え（任意）
- `vite.config.ts`: Vite 設定
- `tsconfig.json`: TypeScript 設定

バックエンド不要の静的サイトです。ビルド済みの `dist/` をそのまま配信できます。
