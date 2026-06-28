<template>
  <view class="page-list">
    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <input class="input-field" v-model="keyword" :placeholder="'搜索' + categoryName" confirm-type="search" />
      </view>
    </view>
    <view class="result-info">
      <text class="result-count">共 {{ filteredList.length }} 条结果</text>
    </view>
    <scroll-view class="poi-list" scroll-y @scrolltolower="loadMore">
      <view class="poi-card" v-for="item in displayList" :key="item.id" @tap="goDetail(item.id)">
        <view class="card-body">
          <text class="card-name">{{ item.name }}</text>
          <view class="card-tags">
            <text class="tag" v-for="tag in (item.tags || []).slice(0, 3)" :key="tag">{{ tag }}</text>
          </view>
          <view class="card-footer">
            <text class="card-rating">⭐ {{ item.rating }}</text>
            <text class="card-addr">{{ (item.address || '').slice(0, 20) }}</text>
          </view>
        </view>
        <text class="card-arrow">></text>
      </view>
    </scroll-view>
  </view>
</template>
<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getPOIs, getCategoryName, fetchPOIs } from '@/utils/dataService'
const keyword = ref('')
const categoryName = ref('')
const pageSize = 30
const displayCount = ref(pageSize)
const allPOIs = ref([])
const filteredList = computed(() => {
  if (!keyword.value) return allPOIs.value
  const kw = keyword.value.toLowerCase()
  return allPOIs.value.filter(p => p.name.toLowerCase().includes(kw) || (p.tags || []).some(t => t.toLowerCase().includes(kw)))
})
const displayList = computed(() => filteredList.value.slice(0, displayCount.value))
function loadMore() { if (displayCount.value < filteredList.value.length) displayCount.value += pageSize }
function goDetail(id) { if (!id || id === 'undefined') return; uni.navigateTo({ url: '/pages/detail/detail?id=' + id }) }
onLoad(async (options) => {
  const cat = options.category || 'food'
  const name = options.name || getCategoryName(cat)
  categoryName.value = decodeURIComponent(name)
  uni.setNavigationBarTitle({ title: categoryName.value })
  try { allPOIs.value = await fetchPOIs(cat) || [] } catch { allPOIs.value = getPOIs(cat) || [] }
})
</script>
<style lang="scss" scoped>
.page-list { min-height: 100vh; display: flex; flex-direction: column; }
.search-bar { padding: 16rpx 24rpx; background-color: #fff; }
.search-input { display: flex; align-items: center; height: 64rpx; background-color: #F5F5F5; border-radius: 32rpx; padding: 0 24rpx; }
.search-icon { font-size: 26rpx; margin-right: 10rpx; }
.input-field { flex: 1; font-size: 26rpx; height: 64rpx; }
.result-info { padding: 12rpx 24rpx; }
.result-count { font-size: 22rpx; color: #999; }
.poi-list { flex: 1; padding: 0 24rpx; }
.poi-card { display: flex; align-items: center; background-color: #fff; border-radius: 16rpx; padding: 20rpx 24rpx; margin-bottom: 12rpx; }
.card-body { flex: 1; min-width: 0; }
.card-name { font-size: 28rpx; font-weight: 500; color: #333; display: block; text-overflow: ellipsis; white-space: nowrap; overflow: hidden; }
.card-tags { display: flex; flex-wrap: wrap; gap: 6rpx; margin-top: 8rpx; }
.tag { font-size: 20rpx; color: #2B8F4E; background-color: #E8F5E9; padding: 2rpx 12rpx; border-radius: 16rpx; }
.card-footer { display: flex; align-items: center; gap: 12rpx; margin-top: 8rpx; }
.card-rating { font-size: 22rpx; color: #F5A623; }
.card-addr { font-size: 20rpx; color: #999; text-overflow: ellipsis; white-space: nowrap; overflow: hidden; }
.card-arrow { font-size: 28rpx; color: #ccc; margin-left: 12rpx; }
.empty { text-align: center; padding: 80rpx 0; }
.empty-text { font-size: 26rpx; color: #ccc; }
</style>
