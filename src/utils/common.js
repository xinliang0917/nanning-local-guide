/**
 * 鍗楀畞鍦伴櫔 - 閫氱敤宸ュ叿鍑芥暟
 */

/**
 * 鏍煎紡鍖栬窛绂绘樉绀?
 * @param {number} meters - 璺濈锛堢背锛?
 * @returns {string}
 */
export function formatDistance(meters) {
  if (meters < 1000) {
    return Math.round(meters) + 'm'
  }
  return (meters / 1000).toFixed(1) + 'km'
}

/**
 * 鏍煎紡鍖栬瘎鍒嗘樉绀?
 * @param {number} rating - 璇勫垎锛?-5锛?
 * @returns {string}
 */
export function formatRating(rating) {
  return rating.toFixed(1)
}

/**
 * Toast鎻愮ず
 * @param {string} title - 鎻愮ず鍐呭
 */
export function showToast(title) {
  uni.showToast({
    title,
    icon: 'none',
    duration: 2000
  })
}
