# portfolio-site

React + TypeScript + Vite のポートフォリオサイト。Cloudflare Pages で公開する(ビルドコマンド `npm run build`、出力先 `dist`)。

## 検証

- `npm run lint`: oxlint を実行する。
- `npm run build`: 型チェック(`tsc -b`)と本番ビルドを実行する。

テストはない。`dist/` はビルド成果物なので手で編集しない。
