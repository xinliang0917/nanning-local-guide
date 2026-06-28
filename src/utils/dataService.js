import { apiGet, apiPost } from "./api.js"

// ===== Mock data (kept as fallback) =====
import foodData from "@/static/mock/poi_food.json"
import attractionData from "@/static/mock/poi_attraction.json"
import shoppingData from "@/static/mock/poi_shopping.json"
import eventData from "@/static/mock/poi_event.json"

const DB = {
  food: foodData.list || [],
  attraction: attractionData.list || [],
  shopping: shoppingData.list || [],
  event: eventData.list || []
}

const CAT_NAMES = { food: "美食", attraction: "景点", shopping: "商圈", event: "活动" }
const CAT_ICONS = { food: "🍜", attraction: "🏛️", shopping: "🛍️", event: "🎉" }

export function getPOIs(category) { return DB[category] || [] }
export function getCategoryName(category) { return CAT_NAMES[category] || category }
export function getCategoryIcon(category) { return CAT_ICONS[category] || "" }

export function getPOIById(id) {
  for (const cat of Object.keys(DB)) {
    const found = DB[cat].find(p => p.id === id)
    if (found) return found
  }
  return null
}

export function getTopRated(category, limit = 10) {
  return [...DB[category]].sort((a, b) => b.rating - a.rating).slice(0, limit)
}

export function getMixedTopRated(limit = 6) {
  const all = []
  for (const cat of ["food", "attraction", "shopping"]) {
    const list = DB[cat] || []
    for (let i = 0; i < Math.min(8, list.length); i++) all.push(list[i])
  }
  return all.sort((a, b) => b.rating - a.rating).slice(0, limit)
}

export function searchPOIs(keyword) {
  if (!keyword) return []
  const kw = keyword.toLowerCase()
  const results = []
  for (const cat of Object.keys(DB)) {
    for (const p of DB[cat]) {
      if (p.name.toLowerCase().includes(kw) || (p.tags || []).some(t => t.toLowerCase().includes(kw)))
        results.push({ ...p, category: cat })
    }
  }
  return results
}

// ===== API-backed functions (with mock fallback) =====
export async function fetchPOIs(category, params = {}) {
  try {
    const d = await apiGet("/pois", { category, ...params })
    return d.list || []
  } catch { return getPOIs(category) }
}

export async function fetchPOIById(id) {
  if (!id || id === 'undefined' || id === 'null') return null
  try { return await apiGet("/pois/" + id) }
  catch { return getPOIById(id) }
}

export async function fetchMixedTopRated(limit = 8) {
  try {
    const d = await apiGet("/pois", { limit: 30 })
    const list = d.list || []
    return list.sort((a, b) => b.rating - a.rating).slice(0, limit)
  } catch { return getMixedTopRated(limit) }
}

export async function fetchNearbyPOIs(lat, lng, limit = 10) {
  try {
    const d = await apiGet("/pois", { lat, lng, limit })
    return d.list || []
  } catch { return getMixedTopRated(limit) }
}

export async function fetchSearchPOIs(keyword) {
  try {
    const d = await apiGet("/pois", { keyword })
    return d.list || []
  } catch { return searchPOIs(keyword) }
}

export function getCategoryCounts() {
  const counts = {}
  for (const cat of Object.keys(DB)) counts[cat] = DB[cat].length
  return counts
}
