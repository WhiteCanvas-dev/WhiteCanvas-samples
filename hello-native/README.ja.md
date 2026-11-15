[English](README.md) | **日本語**

# hello-native

JavaScript と Native を組み合わせた（ハイブリッドの）Extension の最小のサンプルです。画面まわりは JavaScript、重い処理は Native のプログラムが受け持ちます。メディアを右クリックして **Hello Native: ファイルを調べる** を選ぶと、Native のプログラムがファイルを最後まで読み、大きさ・チェックサム（64 ビットの FNV-1a）・先頭のバイトを通知で出します。

大きなファイルを読む・画像を処理する・ほかのツールを動かすなど、JavaScript では難しい処理が要るときにこの分け方を使います。画面に関わることは JavaScript に残します。

## ファイル

```
hello-native/
  manifest.json            "entry"（JavaScript）と "nativeEntry"（プログラム）の両方を書くとハイブリッドになる
  plugins/main.js          JavaScript の側。右クリックのメニュー・プログラムの呼び出し・通知
  native/                  プログラムの Rust のソース
    Cargo.toml
    src/main.rs
  bin/windows/plugin.exe   ビルドしたプログラム（"nativeEntry" のパス）
  locales/ja.json          日本語の文言
  locales/en.json          英語の文言
  .wceignore               native/（ソース）を .wce に入れない
```

## 2 つの側のやりとり

1. JavaScript が `app.native.call('hello/inspect', { path })` を呼びます。パスは `app.media.getFilePath` で取ります（権限 `media:read` が要ります）。
2. コアは最初の呼び出しで `plugin.exe` を起動し、`initialize` を送ります。そのあとは、要求を 1 行の JSON-RPC 2.0 にして、プログラムの標準入力に送ります。
3. プログラムは標準出力に 1 行で答えます。`result` か、`error` です。`error` は JavaScript の側で例外になります。
4. `id` の無い行は、コアへの通知です。このサンプルは `log` を送り、開発者向けのコンソールに出ます。
5. プログラムを止める前に、コアは `shutdown` を送ります。

やりとりの決まりの全体は [Native Runtime プロトコル](https://whitecanvas-dev.github.io/WhiteCanvas-site/reference/native-protocol.html) にあります。

## プログラムをビルドし直す

[Rust](https://www.rust-lang.org/ja/tools/install) を入れてから:

```bash
cd hello-native/native
cargo build --release
cp target/release/hello-native.exe ../bin/windows/plugin.exe
```

そのあと、[リポジトリの README](../README.ja.md#試す) のとおり `.wce` を作ります。プログラムは WhiteCanvas と同じく Windows でだけ動きます。

## 文書

- [Runtime（JS / Native / Hybrid）](https://whitecanvas-dev.github.io/WhiteCanvas-site/develop/runtimes.html)
- [Native Runtime プロトコル](https://whitecanvas-dev.github.io/WhiteCanvas-site/reference/native-protocol.html)
- [Native を含む場合](https://whitecanvas-dev.github.io/WhiteCanvas-site/develop/local.html#native)

## 知っておくとよいこと

- このサンプルは短くするために、要求を 1 つずつ処理しています。コアは同時に複数の要求を送ることがあるので、時間のかかる処理をする Extension は、別のスレッドで答えるようにします。
- Native のプログラムは利用者の権限で動き、アプリからは制限できません。このような Extension を配るときは、Native を含むこと・何をするか・ソースの場所を README などに書いて、利用者が信頼するかを決められるようにしてください。
