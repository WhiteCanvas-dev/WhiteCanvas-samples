[English](README.md) | **日本語**

# hello-ext

JavaScript で書いた Extension の最小のサンプルです。メディアを右クリックして **Hello: マークする** を選ぶとマークが付きます。マークしたものは検索の `hello:yes` で探せて、右パネルにバッジと欄が出ます。

## ファイル

```
hello-ext/
  manifest.json      ID・権限・Hook・設定・検索のトークン・翻訳・アイコン
  plugins/main.js    Extension の処理のすべて
  locales/ja.json    日本語の文言
  locales/en.json    英語の文言
  assets/icon.png    Extension の一覧と通知に出るアイコン
```

## 示していること

| 機能 | 書き方 |
|---|---|
| 右クリックのメニューに「Hello」のグループで項目を足す（複数を選んだときも） | `app.ui.addContextMenuItem({ label, actionHook, batchActionHook, group })` と `app.hooks.register` |
| マークをメディアに保存する | `app.metadata.set` / `get` / `remove` |
| `hello:yes` で検索できる | manifest.json の `searchFilters` |
| 右パネルに欄を出す | `app.metadata.set(id, key, html, { isHtml: true })` |
| プレビューの隅にバッジを出し、押すとマークを外す | `app.ui.setPreviewOverlay` / `clearPreviewOverlay`、Hook の `media-focused` と `preview-action` |
| 通知を出す | `app.notify.post` |
| 設定と、変えたらすぐ反映 | manifest.json の `settings`、`app.settings.get` / `onChange` |
| 日本語と英語 | manifest.json の `locales`、`app.i18n.t`、設定の `label` の横に書く `labelKey` |
| ほかの Extension から呼べる API | manifest.json の `provides` と `app.ext.provide('app.hello.greet', ...)`。呼ぶ側は `app.ext.call` |
| PNG のアイコン | `"icon": "assets/icon.png"`（64 KB まで。Skin の色になじませたいなら `currentColor` を使う SVG にする） |

## 試す

リポジトリの直下で `.wce` を作り、Extension 欄の **ファイルから追加** で入れます。[リポジトリの README](../README.ja.md#試す) を見てください。

## 文書

- [クイックスタート](https://whitecanvas-dev.github.io/WhiteCanvas-site/develop/quickstart.html)
- [Extension API](https://whitecanvas-dev.github.io/WhiteCanvas-site/reference/api.html)
- [manifest.json](https://whitecanvas-dev.github.io/WhiteCanvas-site/reference/manifest.html)
- [Extension 間の呼び出し](https://whitecanvas-dev.github.io/WhiteCanvas-site/develop/extension-calls.html)
- [多言語対応](https://whitecanvas-dev.github.io/WhiteCanvas-site/develop/i18n.html)

## 知っておくとよいこと

- `app.metadata.set` で右パネルの HTML を変えても、開いている右パネルはすぐには描き直されません。次にそのメディアを選んだときに出ます。
- Extension の JS が動き直したとき（無効にしてから有効にしたときなど）は `media-focused` が送り直されないので、バッジは次に選んだときに出ます。
