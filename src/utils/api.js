const API_HOST = "http://8.163.102.155"
export const API_BASE_URL = API_HOST + "/api"

export function getToken() {
  try { return uni.getStorageSync("token") } catch { return "" }
}

export function apiGet(path, data = {}) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: API_BASE_URL + path,
      data,
      header: { "Content-Type": "application/json", "Authorization": getToken() ? "Bearer " + getToken() : "" },
      success: (r) => r.statusCode === 200 ? resolve(r.data) : reject(new Error("HTTP " + r.statusCode)),
      fail: reject,
    })
  })
}

export function apiPost(path, data = {}) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: API_BASE_URL + path,
      method: "POST", data,
      header: { "Content-Type": "application/json", "Authorization": getToken() ? "Bearer " + getToken() : "" },
      success: (r) => r.statusCode === 200 ? resolve(r.data) : reject(new Error("HTTP " + r.statusCode)),
      fail: reject,
    })
  })
}

export function apiPostStream(path, data, onChunk) {
  // For AI chat streaming
}

