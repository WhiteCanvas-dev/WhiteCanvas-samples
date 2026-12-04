**English** | [日本語](README.ja.md)

# WhiteCanvas samples

Small, complete examples for building [WhiteCanvas](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/) extensions and skins. Each folder is one extension you can build, install, and read from top to bottom.

| Folder | Kind | What it shows |
|---|---|---|
| [`hello-ext`](hello-ext/) | Extension (JavaScript) | Context menu, metadata, a search token, a badge on the preview, a right-panel section, settings, notifications, translations, and an API other extensions can call |
| [`hello-native`](hello-native/) | Extension (JavaScript + native) | A hybrid extension: JavaScript owns the UI, and a small Rust program does the file work |
| [`skin-hello`](skin-hello/) | Skin | Drawing the library with your own HTML and CSS, the item count, opening the viewer, the core's context menu, the menu button, and color themes |

For real-world extensions and skins, see the official ones listed in the app under **Extension → Browse**. Each of them also has its own public repository.

## Try a sample

You need [Node.js](https://nodejs.org/) (20.15 / 22.2 or later) to build a `.wce` file. A `.wce` is the folder packed as a ZIP archive.

```bash
node scripts/pack-wce.mjs hello-ext
```

This writes `hello-ext.wce` next to the folder. In WhiteCanvas, open the **Extension** icon in the icon bar, then choose **Add from file** in the Extension panel (for a skin, use the **Skins** tab). See [Running locally](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/local.html) for other ways to install, including loading a folder directly while you develop.

`hello-native` already contains the built program (`bin/windows/plugin.exe`), so you don't need Rust just to try it. Its README explains how to rebuild it.

## Building with an AI agent

[AGENTS.md](AGENTS.md) tells AI coding agents (Claude Code, Codex and others) the rules for WhiteCanvas extensions, how to build a `.wce`, and how to reinstall and test an extension in a running WhiteCanvas through its developer MCP. Claude Code reads it through [CLAUDE.md](CLAUDE.md).

## Learn more

- [Quick start](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/quickstart.html): make your first extension step by step
- [Runtimes (JS / Native / Hybrid)](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/runtimes.html): JavaScript, native, or both
- [Building skins](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/skins.html)
- [Extension API](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/reference/api.html) and [manifest.json](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/reference/manifest.html)
- [Distributing](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/distribute.html)

## License

[MIT](LICENSE). Copy the samples into your own extension and change them freely.

This repository is generated from the WhiteCanvas main repository, so pull requests here cannot be merged. Please report problems as issues.
