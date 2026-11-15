// hello-native: a minimal hybrid extension (JavaScript + a native program).
//
// What it shows:
//   - The JavaScript side owns the UI: it adds a context menu item and posts a notification.
//   - The native side (native/src/main.rs, built into bin/windows/plugin.exe) does the work that
//     JavaScript cannot do well: reading a whole file from disk.
//   - JavaScript calls the native program with app.native.call(method, params). The core starts the
//     program on the first call and talks to it with one JSON-RPC message per line over stdin / stdout.
//
// Split your extension this way when it needs heavy work (file IO, image processing, running other
// tools). Light work and anything that touches the UI belongs in JavaScript.
//
// Docs:
//   Runtimes (JS / native / hybrid): https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/runtimes.html
//   Extension API:                    https://whitecanvas-dev.github.io/WhiteCanvas-site/en/reference/api.html

var INSPECT_HOOK = 'hello-native:inspect';
// A whole file is read, so give big files time (the default is 60 seconds)
var INSPECT_TIMEOUT_MS = 120000;

// Strings live in locales/ja.json and locales/en.json (declared under "locales" in manifest.json)
function t(key, params) {
  var s = app.i18n.t(key);
  if (params) {
    Object.keys(params).forEach(function (k) {
      s = s.replace('{' + k + '}', String(params[k]));
    });
  }
  return s;
}

function formatBytes(n) {
  if (n < 1024) return n + ' B';
  var units = ['KB', 'MB', 'GB', 'TB'];
  var v = n;
  var i = -1;
  do {
    v /= 1024;
    i++;
  } while (v >= 1024 && i < units.length - 1);
  return v.toFixed(1) + ' ' + units[i];
}

function notifyError(detail) {
  app.notify.post({ type: 'error', title: t('helloNative.notify.failedTitle'), body: detail });
}

app.hooks.register('app-started', function () {
  app.ui.addContextMenuItem({
    label: t('helloNative.menu.inspect'),
    actionHook: INSPECT_HOOK,
  });
});

app.hooks.register(INSPECT_HOOK, function (payload) {
  var mediaId = payload && payload.mediaId;
  if (!mediaId) return;

  // Web bookmarks and files inside archives have no file of their own to read
  var file = null;
  try {
    file = app.media.getFilePath(mediaId);
  } catch (e) {
    file = null;
  }
  if (!file || !file.path) {
    notifyError(t('helloNative.notify.noFile'));
    return;
  }

  try {
    // Errors from the native program (a JSON-RPC "error") arrive here as an exception
    var r = app.native.call('hello/inspect', { path: file.path }, { timeoutMs: INSPECT_TIMEOUT_MS });
    app.notify.post({
      type: 'success',
      title: t('helloNative.notify.title'),
      body: t('helloNative.notify.body', { size: formatBytes(r.bytes), hash: r.fnv1a64, head: r.head || '-' }),
    });
  } catch (e) {
    notifyError(String((e && e.message) || e));
  }
});
