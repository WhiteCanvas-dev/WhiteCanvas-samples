**English** | [日本語](README.ja.md)

# skin-hello

A minimal skin. It draws the library as a grid of cards with its own HTML and CSS, shows the item count in the toolbar, and opens items in the viewer on double-click. Use it as a starting point for your own skin.

## Files

```
skin-hello/
  manifest.json           "type": "skin", the icon bar style ("layout"), settings, translations
  skin/
    layout.html           the toolbar and the grid (Vue template syntax)
    setup/01-main.js      the item count, opening items, remembering the last one, the context menu
    styles/00-base.css    the look
  locales/ja.json         Japanese strings
  locales/en.json         English strings
```

## What it shows

| Feature | How |
|---|---|
| Your own grid for the library | `<media-provider>` hands over the items matching this tab's search; the skin draws them |
| Toolbar with search | `<tool-bar>` and `<search-bar>` |
| A menu button that shows the icon bar | `<icon-rail-toggle>` with `"layout": { "iconRail": false }`. It hides itself if the user pins the icon bar |
| Thumbnails | `http://thumb.localhost/media/{mediaId}` |
| The item count | `api.media.count({ query })` and watching `skinTextQuery` |
| Opening an item in the viewer | `api.media.open(mediaId)` |
| Remembering the last item opened | `api.storage.get` / `set` |
| The core's context menu | `api.ui.showContextMenu({ mediaId, x, y })` |
| Color themes, an accent color, columns, showing the count | `settings` with the `theme`, `color` + `css_var`, `number`, and `boolean` types, read as `skinSettings` |
| Japanese and English | `locales` in manifest.json, `t()` in layout.html, and `labelKey` next to each setting's `label` |

## Try it

Build the `.wce` from the repository root, install it from **Add from file** in the **Skins** tab of the Extension panel, and press **Apply**. See the [repository README](../README.md#try-a-sample).

## Docs

- [Building Skins](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/skins.html)
- [Why Skins Are Built This Way](https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/skin-design.html)
