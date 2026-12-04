[English](README.md) | **日本語**

# WhiteCanvas サンプル集

[WhiteCanvas](https://whitecanvas-dev.github.io/WhiteCanvas-site/) の Extension と Skin を作るための、小さくて完結したサンプルです。フォルダ 1 つが Extension 1 つで、そのままビルドして入れられ、上から順に読めます。

| フォルダ | 種類 | 示していること |
|---|---|---|
| [`hello-ext`](hello-ext/) | Extension（JavaScript） | 右クリックのメニュー・メタデータ・検索のトークン・プレビューのバッジ・右パネルの欄・設定・通知・翻訳・ほかの Extension から呼べる API |
| [`hello-native`](hello-native/) | Extension（JavaScript + Native） | ハイブリッドの Extension。画面まわりは JavaScript、ファイルの処理は Rust で書いた小さなプログラムが受け持つ |
| [`skin-hello`](skin-hello/) | Skin | 自前の HTML と CSS で一覧を描く・件数・ビューアーで開く・コアの右クリックメニュー・バーガー・カラーテーマ |

実用的な Extension と Skin は、アプリの **Extension → 探す** に出る公式のものを見てください。どれもそれぞれのリポジトリでソースを公開しています。

## 試す

`.wce` のファイルを作るのに [Node.js](https://nodejs.org/)（20.15 / 22.2 以降）が要ります。`.wce` は、フォルダを ZIP にしたものです。

```bash
node scripts/pack-wce.mjs hello-ext
```

フォルダの隣に `hello-ext.wce` ができます。WhiteCanvas のアイコンパネルで **Extension** のアイコンを押し、Extension 欄の **ファイルから追加** で選びます（Skin は **スキン** のタブから）。作りながらフォルダを直接読み込む方法など、ほかの入れ方は [手元で動かす](https://whitecanvas-dev.github.io/WhiteCanvas-site/develop/local.html) を見てください。

`hello-native` にはビルド済みのプログラム（`bin/windows/plugin.exe`）が入っているので、試すだけなら Rust は要りません。ビルドし直す方法は、その README にあります。

## AI のエージェントと作る

[AGENTS.md](AGENTS.md)（英語）には、AI のエージェント（Claude Code・Codex など）向けに、WhiteCanvas の Extension の決まり・`.wce` の作り方・開発者向けの MCP で動いている WhiteCanvas に入れ直して確かめる手順を書いています。Claude Code は [CLAUDE.md](CLAUDE.md) から読みます。

## もっと知る

- [クイックスタート](https://whitecanvas-dev.github.io/WhiteCanvas-site/develop/quickstart.html)：最初の Extension を順に作る
- [Runtime（JS / Native / Hybrid）](https://whitecanvas-dev.github.io/WhiteCanvas-site/develop/runtimes.html)：JavaScript・Native・その両方
- [Skin の作り方](https://whitecanvas-dev.github.io/WhiteCanvas-site/develop/skins.html)
- [Extension API](https://whitecanvas-dev.github.io/WhiteCanvas-site/reference/api.html) と [manifest.json](https://whitecanvas-dev.github.io/WhiteCanvas-site/reference/manifest.html)
- [配布する](https://whitecanvas-dev.github.io/WhiteCanvas-site/develop/distribute.html)

## ライセンス

[MIT](LICENSE)。自分の Extension にコピーして、自由に書き換えてください。

このリポジトリは WhiteCanvas の本体のリポジトリから自動で作っているので、ここへの Pull Request はマージできません。不具合は Issue で知らせてください。
