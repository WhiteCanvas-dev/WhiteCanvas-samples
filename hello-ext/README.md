**English** | [日本語](README.ja.md)

# hello-ext

A minimal JavaScript extension. Right-click an item and choose **Hello: Mark** to mark it. Marked items can be found with the search `hello:yes`, and show a badge and a section in the right panel.

## Files

```
hello-ext/
  manifest.json      id, permissions, hooks, settings, search token, translations, icon
  plugins/main.js    everything the extension does
  locales/ja.json    Japanese strings
  locales/en.json    English strings
  assets/icon.png    the icon shown in the Extension list and on notifications
```

## What it shows

| Feature | How |
|---|---|
| Context menu items in a "Hello" group, also for several selected items | `app.ui.addContextMenuItem({ label, actionHook, batchActionHook, group })` and `app.hooks.register` |
| Saving a mark with the item | `app.metadata.set` / `get` / `remove` |
| Searching with `hello:yes` | `searchFilters` in manifest.json |
| A section in the right panel | `app.metadata.set(id, key, html, { isHtml: true })` |
| A badge in a corner of the preview that unmarks when clicked | `app.ui.setPreviewOverlay` / `clearPreviewOverlay`, the `media-focused` and `preview-action` hooks |
| A notification | `app.notify.post` |
| Settings that apply right away | `settings` in manifest.json, `app.settings.get` / `onChange` |
| Japanese and English | `locales` in manifest.json, `app.i18n.t`, and `labelKey` next to each setting's `label` |
| An API that other extensions can call | `provides` in manifest.json and `app.ext.provide('app.hello.greet', ...)`; callers use `app.ext.call` |
| A PNG icon | `"icon": "assets/icon.png"` (up to 64 KB; an SVG that uses `currentColor` follows the skin's colors instead) |

## Try it

Build the `.wce` from the repository root and install it from **Add from file** in the Extension panel. See the [repository README](../README.md#try-a-sample).

## Docs

- [Quick start](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/quickstart.html)
- [Extension API](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/reference/api.html)
- [manifest.json](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/reference/manifest.html)
- [Calling other extensions](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/extension-calls.html)
- [Localization](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/i18n.html)

## Good to know

- Changing the right-panel HTML with `app.metadata.set` does not redraw a right panel that is already open. It shows up the next time the item is selected.
- When the extension's script starts again (for example after it is turned off and on), `media-focused` is not sent again, so the badge appears with the next selection.
