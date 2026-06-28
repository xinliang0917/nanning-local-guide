const KEYS = { FAV: 'nn_fav', HIST: 'nn_hist' }

function get(key) {
  try { return uni.getStorageSync(key) || [] } catch { return [] }
}
function set(key, val) { try { uni.setStorageSync(key, val) } catch {} }

function poiId(poi) {
  return poi._id || poi.id || poi.poiId || ''
}

export function getFavorites() { return get(KEYS.FAV) }

export function addFavorite(poi) {
  const id = poiId(poi)
  if (!id) return getFavorites()
  const list = getFavorites()
  if (!list.some(f => f.id === id)) {
    list.unshift({ id, name: poi.name, tags: poi.tags || [], rating: poi.rating })
    set(KEYS.FAV, list)
  }
  return list
}

export function removeFavorite(id) {
  const list = getFavorites().filter(f => f.id !== id)
  set(KEYS.FAV, list)
  return list
}

export function isFavorite(id) {
  return getFavorites().some(f => f.id === id)
}

export function getHistory() { return get(KEYS.HIST) }

export function addToHistory(poi) {
  const id = poiId(poi)
  if (!id) return getHistory()
  const list = get(KEYS.HIST).filter(h => h.id !== id)
  list.unshift({ id, name: poi.name, visitedAt: Date.now() })
  if (list.length > 50) list.length = 50
  set(KEYS.HIST, list)
  return list
}

export function clearAll() {
  try { uni.removeStorageSync(KEYS.FAV); uni.removeStorageSync(KEYS.HIST) } catch {}
}
