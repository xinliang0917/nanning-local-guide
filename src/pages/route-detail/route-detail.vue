<template>
  <view class="page-route" v-if="route">
    <view class="route-header" :style="{ backgroundColor: route.color }">
      <text class="route-emoji-big">{{ route.emoji }}</text>
      <text class="route-name">{{ route.name }}</text>
      <view class="route-meta-row">
        <text class="route-tag">{{ route.duration }}</text>
        <text class="route-tag">{{ route.stops.length }} 站</text>
        <text class="route-tag" v-for="tag in route.tags.slice(0, 2)" :key="tag">{{ tag }}</text>
      </view>
      <text class="route-desc">{{ route.description }}</text>
    </view>
    <view class="tips-section" v-if="route.tips">
      <text class="tips-label">💡 小贴士</text>
      <text class="tips-text">{{ route.tips }}</text>
    </view>
    <view class="stops-section">
      <text class="section-title">🗺️ 路线站点 ({{ route.stops.length }})</text>
      <view class="stop-list">
        <view class="stop-item" v-for="(stop, idx) in route.stops" :key="idx" @tap="goPOIDetail(stop)">
          <view class="stop-order"><text class="stop-num">{{ stop.order }}</text></view>
          <view class="stop-body">
            <text class="stop-name">{{ stop.name }}</text>
            <text class="stop-time">⏱ {{ stop.duration }}</text>
          </view>
          <text class="stop-arrow">&gt;</text>
        </view>
      </view>
    </view>
  </view>
  <view class="loading" v-else><text>加载中...</text></view>
</template>
<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getRouteById, getRouteStopPOI, fetchRouteById } from '@/utils/routeService'
const route = ref(null)
function goPOIDetail(stop) {
  const poi = getRouteStopPOI(stop.name)
  if (poi && poi.id) { uni.navigateTo({ url: '/pages/detail/detail?id=' + poi.id }) }
  else { uni.showToast({ title: '暂无详情', icon: 'none' }) }
}
onLoad(async (options) => {
  if (options.id) {
    try { route.value = await fetchRouteById(options.id) } catch { route.value = getRouteById(options.id) }
  }
})
</script>
<style lang="scss" scoped>
.page-route { min-height: 100vh; padding-bottom: 40rpx; }
.route-header { padding: 40rpx 32rpx; display: flex; flex-direction: column; align-items: center; text-align: center; }
.route-emoji-big { font-size: 72rpx; }
.route-name { font-size: 36rpx; font-weight: 700; color: #333; margin-top: 16rpx; }
.route-meta-row { display: flex; flex-wrap: wrap; gap: 10rpx; justify-content: center; margin-top: 16rpx; }
.route-tag { font-size: 22rpx; color: #666; background-color: rgba(255,255,255,0.7); padding: 4rpx 16rpx; border-radius: 20rpx; }
.route-desc { font-size: 26rpx; color: #555; line-height: 1.6; margin-top: 20rpx; text-align: left; }
.tips-section { background-color: #FFF8E1; margin: 16rpx 24rpx 0; border-radius: 16rpx; padding: 24rpx; }
.tips-label { font-size: 26rpx; font-weight: 600; color: #F5A623; display: block; margin-bottom: 8rpx; }
.tips-text { font-size: 24rpx; color: #666; line-height: 1.5; }
.stops-section { background-color: #fff; margin: 16rpx 24rpx 0; border-radius: 16rpx; padding: 24rpx; }
.section-title { font-size: 28rpx; font-weight: 600; color: #333; display: block; margin-bottom: 16rpx; }
.stop-item { display: flex; align-items: center; padding: 20rpx 0; border-bottom: 1rpx solid #F5F5F5; }
.stop-item:last-child { border-bottom: none; }
.stop-order { width: 48rpx; height: 48rpx; border-radius: 50%; background-color: #2B8F4E; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.stop-num { font-size: 24rpx; color: #fff; font-weight: 600; }
.stop-body { flex: 1; margin: 0 20rpx; min-width: 0; }
.stop-name { font-size: 28rpx; color: #333; font-weight: 500; display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.stop-time { font-size: 22rpx; color: #999; margin-top: 4rpx; display: block; }
.stop-arrow { font-size: 28rpx; color: #ccc; flex-shrink: 0; }
.loading { display: flex; align-items: center; justify-content: center; height: 60vh; font-size: 28rpx; color: #999; }
</style>
