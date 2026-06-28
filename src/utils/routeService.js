﻿import { apiGet } from "./api.js"

// ===== Mock data fallback =====
import routesData from "@/static/mock/routes.json"
const mockRoutes = routesData.list || []

export function getAllRoutes() { return mockRoutes }
export function getRouteById(id) { return mockRoutes.find(r => r.id === id) || null }
export function getRoutesByCategory(category) {
  if (!category) return mockRoutes
  return mockRoutes.filter(r => r.category === category)
}

// ===== API functions =====
export async function fetchAllRoutes() {
  try { return await apiGet("/routes") || [] }
  catch { return mockRoutes }
}

export async function fetchRouteById(id) {
  try { return await apiGet("/routes/" + id) }
  catch { return getRouteById(id) }
}

// POI lookup for route stops
import { getPOIs, searchPOIs } from "./dataService.js"
export function getRouteStopPOI(stopName) {
  const norm = stopName.replace(/[（(]/g, "(").replace(/[）)]/g, ")").replace(/\s+/g, " ")
  const base = norm.replace(/\([^)]*\)/g, "").trim()

  let r = searchPOIs(norm)
  if (r.length > 0) return r[0]
  if (base && base !== norm) {
    r = searchPOIs(base)
    if (r.length > 0) return r[0]
  }

  const kws = base.split(/[\s,，、\/]+/).filter(k => k.length >= 2)
  if (kws.length > 0) {
    for (const cat of ["food", "attraction", "shopping", "event"]) {
      for (const p of getPOIs(cat)) {
        if (kws.some(k => p.name.includes(k))) return p
      }
    }
  }
  return null
}
