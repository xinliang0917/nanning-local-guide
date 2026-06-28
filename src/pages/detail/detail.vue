\xef\xbb\xbf﻿\xef\xbb\xbf﻿<template>
  <view class="page-detail" v-if="poi">
    <view class="detail-header">
      <text class="poi-name">{{ poi.name }}</text>
      <view class="poi-meta-row">
        <text class="poi-category">{{ getCategoryName(poi.category) }}</text>
        <text class="poi-rating">⭐ {{ poi.rating }}</text>
        <text class="poi-price" v-if="poi.price_level">{{ poi.price_level }}</text>
      </view>
      <text class="poi-distance" v-if="distanceText">距你 {{ distanceText }}</text>
    </view>

    <view class="info-card">
      <view class="info-row" v-if="poi.address">
        <text class="info-label">📍 地址</text>
        <text class="info-value">{{ poi.address }}</text>
      </view>
      <view class="info-row" v-if="poi.phone">
        <text class="info-label">📞 电话</text>
        <text class="info-value phone" @tap="callPhone(poi.phone)">{{ poi.phone }}</text>
      </view>
      <view class="info-row" v-if="poi.business_hours">
        <text class="info-label">🕐 营业时间</text>
        <text class="info-value">{{ poi.business_hours }}</text>
      </view>
    </view>

    <view class="tags-section" v-if="poi.tags && poi.tags.length">
      <text class="section-label">🏷️ 标签</text>
      <view class="tags-list">
        <text class="tag" v-for="tag in poi.tags" :key="tag">{{ tag }}</text>
      </view>
    </view>

    <view class="map-area">
      <view class="map-header">
        <text class="section-label">🗺️ 位置</text>
        <text class="copy-addr" @tap="copyAddress">复制地址</text>
      </view>
      <view class="map-placeholder" @tap="openMap">
        <text class="map-icon">🗺️</text>
        <text class="map-text">{{ poi.address || '南宁市' }}</text>
        <text class="map-sub">点击打开地图导航</text>
      </view>
    </view>

    <view class="action-bar">
      <view class="action-btn-sec" @tap="toggleFav">
        <text class="action-text">{{ isFav ? "❤️" : "🤍" }} {{ isFav ? "已收藏" : "收藏" }}</text>
      </view>
      <view class="action-btn" @tap="openMap">
        <text class="action-text">导航去这里</text>
      </view>
    </view>
  </view>

  <view class="loading" v-else>
    <text>加载中...</text>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getPOIById, getCategoryName, fetchPOIById } from '@/utils/dataService'
import { getLocation, calcDistance, formatDistance } from '@/utils/location'
import { addFavorite, removeFavorite, isFavorite, addToHistory } from '@/utils/userService'

const poi = ref(null)
const distanceText = ref('')
const isFav = ref(false)

function toggleFav() {
  if (!poi.value) return
  if (isFav.value) {
    removeFavorite(poi.value.id)
    isFav.value = false
    uni.showToast({ title: '已取消收藏', icon: 'none' })
  } else {
    addFavorite(poi.value)
    isFav.value = true
    uni.showToast({ title: '已收藏', icon: 'success' })
  }
}

function callPhone(phone) {
  uni.makePhoneCall({ phoneNumber: phone })
}

function openMap() {
  if (!poi.value) return
  const c = poi.value.location.coordinates
  uni.openLocation({
    latitude: c[1],
    longitude: c[0],
    name: poi.value.name,
    address: poi.value.address,
    fail() {
      uni.showToast({ title: '请在手机上使用此功能', icon: 'none' })
    }
  })
}

function copyAddress() {
  if (!poi.value) return
  const text = poi.value.name + '\n' + (poi.value.address || '')
  uni.setClipboardData({
    data: text,
    success() {
      uni.showToast({ title: '地址已复制', icon: 'success' })
    }
  })
}

onLoad(async (options) => {
  if (!options.id || options.id === 'undefined' || options.id === 'null') return
  if (options.id) {
    try { poi.value = await fetchPOIById(options.id) } catch { poi.value = getPOIById(options.id)
    if (poi.value) { addToHistory(poi.value); isFav.value = isFavorite(poi.value.id) } }
    const loc = await getLocation()
    if (poi.value && poi.value.location) {
      const coords = poi.value.location.coordinates
      const dist = calcDistance(loc.latitude, loc.longitude, coords[1], coords[0])
      distanceText.value = formatDistance(dist)
    }
  }
})
</script>

<style lang="scss" scoped>
.page-detail { min-height: 100vh; padding-bottom: 120rpx; }
.detail-header {
  background: linear-gradient(135deg, #2B8F4E, #3CB365);
  padding: 40rpx 32rpx; color: #fff;
}
.poi-name { font-size: 36rpx; font-weight: 700; display: block; }
.poi-meta-row { display: flex; align-items: center; gap: 16rpx; margin-top: 16rpx; }
.poi-category { font-size: 24rpx; background-color: rgba(255,255,255,0.2); padding: 4rpx 16rpx; border-radius: 20rpx; }
.poi-rating { font-size: 26rpx; }
.poi-price { font-size: 24rpx; }
.poi-distance { font-size: 24rpx; margin-top: 12rpx; display: block; opacity: 0.8; }

.info-card {
  background-color: #fff; margin: 16rpx 24rpx 0;
  border-radius: 16rpx; padding: 8rpx 0;
}
.info-row {
  display: flex; padding: 20rpx 24rpx; border-bottom: 1rpx solid #F5F5F5;
}
.info-row:last-child { border-bottom: none; }
.info-label { font-size: 26rpx; color: #999; width: 140rpx; flex-shrink: 0; }
.info-value { font-size: 26rpx; color: #333; flex: 1; }
.phone { color: #2B8F4E; text-decoration: underline; }

.tags-section {
  background-color: #fff; margin: 16rpx 24rpx 0;
  border-radius: 16rpx; padding: 24rpx;
}
.section-label { font-size: 26rpx; font-weight: 600; color: #333; display: block; margin-bottom: 12rpx; }
.tags-list { display: flex; flex-wrap: wrap; gap: 8rpx; }
.tag { font-size: 22rpx; color: #2B8F4E; background-color: #E8F5E9; padding: 6rpx 18rpx; border-radius: 20rpx; }

.map-area {
  background-color: #fff; margin: 16rpx 24rpx 0;
  border-radius: 16rpx; padding: 24rpx;
}
.map-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12rpx; }
.copy-addr { font-size: 24rpx; color: #2B8F4E; }
.map-placeholder {
  background-color: #F8F8F8; border-radius: 12rpx;
  padding: 36rpx; display: flex; flex-direction: column; align-items: center;
}
.map-icon { font-size: 48rpx; }
.map-text { font-size: 26rpx; color: #333; margin-top: 12rpx; text-align: center; }
.map-sub { font-size: 22rpx; color: #999; margin-top: 8rpx; }

.action-bar {
  display: flex; gap: 16rpx;
  position: fixed; bottom: 0; left: 0; right: 0;
  padding: 16rpx 32rpx;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  background-color: #fff;
  box-shadow: 0 -4rpx 16rpx rgba(0,0,0,0.06);
}
.action-btn-sec {
  flex: 0 0 180rpx; height: 88rpx; background-color: #F5F5F5;
  border-radius: 44rpx;
  display: flex; align-items: center; justify-content: center;
}
.action-btn {
  flex: 1; height: 88rpx; background-color: #2B8F4E;
  border-radius: 44rpx;
  display: flex; align-items: center; justify-content: center;
}
.action-text { font-size: 32rpx; color: #fff; font-weight: 600; }

.loading { display: flex; align-items: center; justify-content: center; height: 60vh; font-size: 28rpx; color: #999; }
</style>
