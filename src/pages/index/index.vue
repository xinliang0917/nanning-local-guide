\xef\xbb\xbf﻿<template>
  <view class="page-index">
    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <text class="search-placeholder">搜索美食、景点、商圈...</text>
      </view>
    </view>

    <view class="location-bar" v-if="locating">
      <text class="locating-text">📍 正在定位...</text>
    </view>

    <!-- 附近推荐 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">{{ nearbyTitle }}</text>
        <text class="section-more" @tap="goCategory">更多 ></text>
      </view>
      <view class="recommend-list">
        <view class="poi-card" v-for="item in nearbyList" :key="item.id" @tap="goDetail(item.id)">
          <view class="card-left">
            <text class="card-title">{{ item.name }}</text>
            <view class="card-tags">
              <text class="tag" v-for="tag in (item.tags || []).slice(0, 3)" :key="tag">{{ tag }}</text>
            </view>
            <view class="card-meta">
              <text class="card-rating">⭐ {{ item.rating }}</text>
              <text class="card-dist" v-if="item.distance !== null">{{ item.distance }}</text>
            </view>
          </view>
          <view class="card-right"><text class="card-arrow">></text></view>
        </view>
      </view>
    </view>

    <!-- 高分推荐 -->
    <view class="section" v-if="topRatedList.length">
      <view class="section-header">
        <text class="section-title">高分推荐</text>
      </view>
      <view class="recommend-list">
        <view class="poi-card" v-for="item in topRatedList" :key="item.id" @tap="goDetail(item.id)">
          <view class="card-left">
            <text class="card-title">{{ item.name }}</text>
            <view class="card-tags">
              <text class="tag" v-for="tag in (item.tags || []).slice(0, 3)" :key="tag">{{ tag }}</text>
            </view>
            <view class="card-meta">
              <text class="card-rating">⭐ {{ item.rating }}</text>
            </view>
          </view>
          <view class="card-right"><text class="card-arrow">></text></view>
        </view>
      </view>
    </view>

    <!-- 推荐路线 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">推荐路线</text>
        <text class="section-more" @tap="goRouteDetail(routeList[0]?.id)">查看 ></text>
      </view>
      <scroll-view class="route-scroll" scroll-x enable-flex>
        <view class="route-card" v-for="r in routeList" :key="r.id" @tap="goRouteDetail(r.id)">
          <view class="route-cover" :style="{ backgroundColor: r.color }">
            <text class="route-emoji">{{ r.emoji }}</text>
          </view>
          <text class="route-name-text">{{ r.name }}</text>
          <view class="route-meta-row">
            <text class="route-duration">{{ r.duration }}</text>
            <text class="route-count">{{ r.stops.length }}站</text>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getMixedTopRated, fetchNearbyPOIs, fetchMixedTopRated } from '@/utils/dataService'
import { getLocation, calcDistance, formatDistance } from '@/utils/location'
import { getAllRoutes } from '@/utils/routeService'

const locating = ref(true)
const nearbyTitle = ref('附近推荐')
const nearbyList = ref([])
const topRatedList = ref([])
const routeList = ref(getAllRoutes())

onLoad(async () => {
  const loc = await getLocation()
  locating.value = false

  let pois
  try { pois = await fetchNearbyPOIs(loc.latitude, loc.longitude, 20) } catch { pois = getMixedTopRated(30) }
  if (!pois || !Array.isArray(pois)) pois = []
  const withDist = pois.map(p => {
    const c = p.location.coordinates
    const d = calcDistance(loc.latitude, loc.longitude, c[1], c[0])
    return { ...p, _distance: d, distance: formatDistance(d) }
  })
  withDist.sort((a, b) => a._distance - b._distance)
  nearbyList.value = withDist.slice(0, 6)
  nearbyTitle.value = '附近推荐'

  try { topRatedList.value = (await fetchMixedTopRated(12)).slice(0, 4) } catch { topRatedList.value = getMixedTopRated(12).slice(0, 4) }
})

function goDetail(id) {
  if (!id) return
  uni.navigateTo({ url: '/pages/detail/detail?id=' + id })
}

function goRouteDetail(id) {
  if (id) uni.navigateTo({ url: '/pages/route-detail/route-detail?id=' + id })
}

function goCategory() {
  uni.switchTab({ url: '/pages/category/category' })
}
</script>

<style lang="scss" scoped>
.page-index { min-height: 100vh; padding-bottom: 20rpx; }

.search-bar { padding: 20rpx 24rpx; background-color: #fff; }
.search-input { display: flex; align-items: center; height: 72rpx; background-color: #F5F5F5; border-radius: 36rpx; padding: 0 28rpx; }
.search-icon { font-size: 28rpx; margin-right: 12rpx; }
.search-placeholder { font-size: 26rpx; color: #999; }

.location-bar { padding: 12rpx 24rpx; }
.locating-text { font-size: 24rpx; color: #2B8F4E; }

.section { margin-top: 16rpx; padding: 0 24rpx; }
.section-header { display: flex; justify-content: space-between; align-items: center; padding: 24rpx 0 16rpx; }
.section-title { font-size: 32rpx; font-weight: 600; color: #333; }
.section-more { font-size: 24rpx; color: #999; }

.recommend-list { display: flex; flex-direction: column; gap: 16rpx; }
.poi-card { display: flex; align-items: center; background-color: #fff; border-radius: 16rpx; padding: 24rpx; }
.card-left { flex: 1; min-width: 0; }
.card-title { font-size: 30rpx; font-weight: 600; color: #333; display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.card-tags { display: flex; flex-wrap: wrap; gap: 8rpx; margin-top: 12rpx; }
.tag { font-size: 20rpx; color: #2B8F4E; background-color: #E8F5E9; padding: 4rpx 14rpx; border-radius: 20rpx; }
.card-meta { display: flex; align-items: center; margin-top: 12rpx; gap: 16rpx; }
.card-rating { font-size: 24rpx; color: #F5A623; }
.card-dist { font-size: 24rpx; color: #999; }
.card-right { margin-left: 16rpx; flex-shrink: 0; }
.card-arrow { font-size: 28rpx; color: #ccc; }

/* 路线 */
.route-scroll { display: flex; flex-direction: row; white-space: nowrap; padding-bottom: 8rpx; gap: 20rpx; }
.route-card { display: inline-flex; flex-direction: column; width: 240rpx; background-color: #fff; border-radius: 16rpx; overflow: hidden; }
.route-cover { height: 140rpx; display: flex; align-items: center; justify-content: center; }
.route-emoji { font-size: 56rpx; }
.route-name-text { font-size: 26rpx; font-weight: 500; color: #333; padding: 12rpx 16rpx 4rpx; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.route-meta-row { display: flex; gap: 8rpx; padding: 0 16rpx 12rpx; }
.route-duration, .route-count { font-size: 20rpx; color: #999; }
</style>
