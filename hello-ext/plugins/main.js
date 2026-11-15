// hello-ext: a minimal JavaScript extension.
//
// What it does:
//   1. Context menu "Hello: Mark" saves a mark with app.metadata.set
//      (searchFilters in manifest.json makes it searchable as `hello:yes`)
//   2. Posts a notification when marking (can be turned off in the settings)
//   3. Shows a badge in a corner of the preview while a marked item is in the right panel or the viewer
//      (click the badge to unmark; its text and position follow the settings right away)
//   4. Adds its own section to the right panel with metadata saved as HTML (isHtml: true)
//   5. Offers app.hello.greet, which other extensions can call with app.ext.call
//
// Docs:
//   Quick start:   https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/quickstart.html
//   Extension API: https://whitecanvas-dev.github.io/WhiteCanvas-site/en/reference/api.html
//   manifest.json: https://whitecanvas-dev.github.io/WhiteCanvas-site/en/reference/manifest.html
//
// Strings come from locales/ja.json and locales/en.json, declared under "locales" in manifest.json.
// The core loads them before this script runs, and app.i18n.t picks the user's language.

var EXT_ID = 'hello-ext';
var MARK_KEY = 'mark';          // must match the searchFilters key in manifest.json (hello:yes)
var PANEL_KEY = 'hello_panel';  // saved with isHtml: true, so the right panel draws it as a section

var currentMediaId = null;

function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function t(key, params) {
  var s = app.i18n.t(key);
  if (params) {
    Object.keys(params).forEach(function (k) {
      s = s.replace('{' + k + '}', String(params[k]));
    });
  }
  return s;
}

function isMarked(mediaId) {
  return app.metadata.get(mediaId, MARK_KEY) === 'yes';
}

function mark(mediaId) {
  var now = new Date().toISOString();
  app.metadata.set(mediaId, MARK_KEY, 'yes');
  // The right panel draws this as a section titled after the extension
  app.metadata.set(
    mediaId,
    PANEL_KEY,
    '<div class="hello-panel">' +
      '<p>' + esc(t('helloExt.panel.marked')) + '</p>' +
      '<p><small>' + esc(t('helloExt.panel.markedAt')) + ': ' + esc(now) + '</small></p>' +
    '</div>',
    { isHtml: true }
  );
}

function unmark(mediaId) {
  app.metadata.remove(mediaId, MARK_KEY);
  app.metadata.remove(mediaId, PANEL_KEY);
}

function notifyMarked(count) {
  if (app.settings.get('notify_on_mark') === false) return;
  app.notify.post({
    type: 'info',
    title: t('helloExt.notify.markedTitle'),
    body: t('helloExt.notify.markedBody', { count: count }),
  });
}

// Draws the badge in a corner of the preview (right panel / viewer)
function renderBadge(mediaId) {
  if (!mediaId || !isMarked(mediaId)) {
    app.ui.clearPreviewOverlay();
    return;
  }
  var text = app.settings.get('badge_text');
  if (text === null || text === undefined) text = 'Hello!';
  var position = app.settings.get('badge_position') || 'top-left';
  app.ui.setPreviewOverlay({
    position: position,
    html:
      '<style>.hello-badge{padding:2px 8px;border-radius:10px;background:#2e9e5b;color:#fff;' +
      'font-size:11px;cursor:pointer;opacity:.9}.hello-badge:hover{opacity:1}</style>' +
      '<button type="button" class="hello-badge" data-action="unmark" title="' + esc(t('helloExt.menu.unmark')) + '">' +
      esc(text) + '</button>',
  });
}

app.hooks.register('app-started', function () {
  app.ui.addContextMenuItem({
    label: t('helloExt.menu.mark'),
    actionHook: 'hello-ext:mark',
    batchActionHook: 'hello-ext:mark-batch',
    group: t('helloExt.menu.group'),
  });
  app.ui.addContextMenuItem({
    label: t('helloExt.menu.unmark'),
    actionHook: 'hello-ext:unmark',
    group: t('helloExt.menu.group'),
  });
});

app.hooks.register('hello-ext:mark', function (payload) {
  mark(payload.mediaId);
  notifyMarked(1);
  if (payload.mediaId === currentMediaId) renderBadge(currentMediaId);
});

app.hooks.register('hello-ext:mark-batch', function (payload) {
  var ids = payload.mediaIds || [];
  ids.forEach(mark);
  notifyMarked(ids.length);
  if (ids.indexOf(currentMediaId) >= 0) renderBadge(currentMediaId);
});

app.hooks.register('hello-ext:unmark', function (payload) {
  unmark(payload.mediaId);
  if (payload.mediaId === currentMediaId) renderBadge(currentMediaId);
});

// Redraw the badge when the item shown in the right panel / viewer changes
app.hooks.register('media-focused', function (payload) {
  currentMediaId = payload && payload.mediaId;
  renderBadge(currentMediaId);
});

// A click on the badge (data-action="unmark")
app.hooks.register('preview-action', function (payload) {
  if (!payload || payload.extensionId !== EXT_ID) return;
  if (payload.action === 'unmark' && currentMediaId) {
    unmark(currentMediaId);
    renderBadge(currentMediaId);
  }
});

// Apply changes to the badge text and position right away
app.settings.onChange(function () {
  renderBadge(currentMediaId);
});

// An API other extensions can call with app.ext.call('app.hello.greet', { name }) (declared under "provides" in manifest.json)
app.ext.provide('app.hello.greet', function (params) {
  var name = params && params.name ? String(params.name) : 'world';
  return { greeting: 'Hello, ' + name + '!', from: EXT_ID };
});
