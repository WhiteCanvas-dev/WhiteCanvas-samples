// skin-hello setup.js. It runs inside Vue's setup() and receives:
//   api, ref, reactive, computed, watch, watchEffect, skinFilters, skinTextQuery, skinSettings
// What it returns can be used in layout.html.
// Docs: https://whitecanvas-dev.github.io/WhiteCanvas-site/en/develop/skins.html

// Item count badge: how many items match this tab's search
const total = ref(0)

async function refreshCount() {
  try {
    // skinTextQuery is this tab's search text (read-only). count takes an object, not a string
    total.value = await api.media.count({ query: skinTextQuery.value || '' })
  } catch (e) {
    console.error('[skin-hello] count failed', e)
  }
}

// Count again whenever the search text changes
watch(skinTextQuery, refreshCount, { immediate: true })

// Remember the last item opened with a double-click in the skin's own storage, so it keeps its outline after a reload
const lastOpened = ref(null)
api.storage.get('last_opened').then((v) => { if (v) lastOpened.value = v }).catch(() => {})

async function openItem(mediaId) {
  lastOpened.value = mediaId
  try {
    await api.storage.set('last_opened', mediaId)
  } catch (e) {
    console.error('[skin-hello] storage.set failed', e)
  }
  // Opens the item the same way as the default view does (in the viewer)
  api.media.open(mediaId)
}

// Right-click shows the core's context menu (core items plus items added by extensions) outside the skin's frame.
// Pass clientX / clientY as they are; the core adds the frame's position
function onItemContextMenu(item, e) {
  if (!item) return
  api.ui.showContextMenu({ mediaId: item.media_id, x: e.clientX, y: e.clientY }).catch(console.error)
}

return { total, lastOpened, openItem, onItemContextMenu }
