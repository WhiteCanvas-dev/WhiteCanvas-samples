[English](README.md) | **日本語**

# skin-hello

Skin の最小のサンプルです。自前の HTML と CSS でライブラリをカードのグリッドに描き、ツールバーに件数を出し、ダブルクリックでビューアーを開きます。自分の Skin を作るときの出発点にしてください。

## ファイル

```
skin-hello/
  manifest.json           "type": "skin"・アイコンパネルの出し方（"layout"）・設定・翻訳
  skin/
    layout.html           ツールバーとグリッド（Vue のテンプレートの書き方）
    setup/01-main.js      件数・ビューアーで開く・最後に開いたものを覚える・右クリックのメニュー
    styles/00-base.css    見た目
  locales/ja.json         日本語の文言
  locales/en.json         英語の文言
```

## 示していること

| 機能 | 書き方 |
|---|---|
| 自前のグリッドで一覧を描く | `<media-provider>` がこのタブの検索に合うメディアを渡し、描くのは Skin |
| 検索のあるツールバー | `<tool-bar>` と `<search-bar>` |
| アイコンパネルを出すバーガー | `<icon-rail-toggle>` と `"layout": { "iconRail": false }`。利用者がアイコンパネルを固定にすると、自分で消える |
| サムネイル | `http://thumb.localhost/media/{mediaId}` |
| 件数 | `api.media.count({ query })` と、`skinTextQuery` の監視 |
| ビューアーで開く | `api.media.open(mediaId)` |
| 最後に開いたものを覚える | `api.storage.get` / `set` |
| コアの右クリックのメニュー | `api.ui.showContextMenu({ mediaId, x, y })` |
| カラーテーマ・アクセントカラー・列数・件数の表示 | `settings` の `theme`・`color` + `css_var`・`number`・`boolean` の型。`skinSettings` で読む |
| 日本語と英語 | manifest.json の `locales`、layout.html の `t()`、設定の `label` の横に書く `labelKey` |

## 試す

リポジトリの直下で `.wce` を作り、Extension 欄の **スキン** のタブの **ファイルから追加** で入れて、**適用** を押します。[リポジトリの README](../README.ja.md#試す) を見てください。

## 文書

- [Skin の作り方](https://whitecanvas-dev.github.io/WhiteCanvas-site/develop/skins.html)
- [Skin はなぜこういう作りなのか](https://whitecanvas-dev.github.io/WhiteCanvas-site/develop/skin-design.html)
