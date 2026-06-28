let cachedLocation = null

export function getLocation() {
  if (cachedLocation) {
    return Promise.resolve(cachedLocation)
  }
  return new Promise((resolve) => {
    uni.getLocation({
      type: 'gcj02',
      success(res) {
        cachedLocation = { latitude: res.latitude, longitude: res.longitude }
        resolve(cachedLocation)
      },
      fail() {
        const def = { latitude: 22.817, longitude: 108.366 }
        cachedLocation = def
        resolve(def)
      }
    })
  })
}

export function calcDistance(lat1, lng1, lat2, lng2) {
  const R = 6371000
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function formatDistance(meters) {
  if (meters < 1000) return Math.round(meters) + 'm'
  return (meters / 1000).toFixed(1) + 'km'
}
