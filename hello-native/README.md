**English** | [日本語](README.ja.md)

# hello-native

A minimal hybrid extension: JavaScript for the UI, a native program for the heavy work. Right-click an item and choose **Hello Native: Inspect file**. The native program reads the whole file and a notification shows its size, a checksum (64-bit FNV-1a), and its first bytes.

Use this split when your extension needs work that JavaScript can't do well, such as reading large files, processing images, or running other tools. Anything that touches the UI stays in JavaScript.

## Files

```
hello-native/
  manifest.json            "entry" (JavaScript) and "nativeEntry" (the program) together make it hybrid
  plugins/main.js          the JavaScript side: context menu, calling the program, notification
  native/                  the Rust source of the program
    Cargo.toml
    src/main.rs
  bin/windows/plugin.exe   the built program (the path in "nativeEntry")
  locales/ja.json          Japanese strings
  locales/en.json          English strings
  .wceignore               keeps native/ (the source) out of the .wce
```

## How the two halves talk

1. JavaScript calls `app.native.call('hello/inspect', { path })`. The path comes from `app.media.getFilePath`, which needs the `media:read` permission.
2. The core starts `plugin.exe` on the first call and sends `initialize`. After that it sends each request as one line of JSON-RPC 2.0 on the program's stdin.
3. The program answers with one line on stdout: a `result`, or an `error` that JavaScript receives as an exception.
4. A line without an `id` is a notification to the core. This sample sends `log`, which appears in the developer console.
5. Before it stops the program, the core sends `shutdown`.

The full protocol is in [Native Runtime Protocol](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/reference/native-protocol.html).

## Rebuild the program

Install [Rust](https://www.rust-lang.org/tools/install), then:

```bash
cd hello-native/native
cargo build --release
cp target/release/hello-native.exe ../bin/windows/plugin.exe
```

Build the `.wce` afterwards, as described in the [repository README](../README.md#try-a-sample). The program runs on Windows only, like WhiteCanvas.

## Docs

- [Runtimes (JS / Native / Hybrid)](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/runtimes.html)
- [Native Runtime Protocol](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/reference/native-protocol.html)
- [If it includes Native code](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/local.html#native)

## Good to know

- This sample answers requests one at a time to stay short. The core may send several at once, so a real extension that does slow work should answer them on worker threads.
- A native program runs with the user's privileges, and the app cannot restrict it. When you share an extension like this, say in its README that it includes native code, what the code does, and where the source is, so users can decide whether to trust it.
