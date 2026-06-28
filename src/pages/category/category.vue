<template>
  <view class="page-category">
    <!-- 分类网格 -->
    <view class="category-grid">
      <view
        class="category-item"
        v-for="cat in categories"
        :key="cat.id"
        @tap="goList(cat)"
      >
        <view class="category-icon" :style="{ backgroundColor: cat.bgColor }">
          <text class="category-emoji">{{ cat.emoji }}</text>
        </view>
        <text class="category-name">{{ cat.name }}</text>
        <text class="category-desc">{{ cat.desc }}</text>
      </view>
    </view>

    <!-- 热门推荐 -->
    <view class="section" v-if="hotPOIs.length">
      <view class="section-header">
        <text class="section-title">热门推荐</text>
      </view>
      <view class="hot-list">
        <view
          class="hot-card"
          v-for="item in hotPOIs"
          :key="item.id"
          @tap="goDetail(item.id)"
        >
          <text class="hot-name">{{ item.name }}</text>
          <text class="hot-rating">⭐ {{ item.rating }}</text>
          <text class="hot-tag" v-for="tag in (item.tags || []).slice(0, 2)" :key="tag">{{ tag }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { getPOIs, getCategoryName, getMixedTopRated } from '@/utils/dataService'

const categories = [
  { id: 'food', name: '美食', emoji: '🍜', desc: getPOIs('food').length + ' 家店', bgColor: '#FFF3E0' },
  { id: 'attraction', name: '景点', emoji: '🏛️', desc: getPOIs('attraction').length + ' 个景点', bgColor: '#E8F5E9' },
  { id: 'shopping', name: '商圈', emoji: '🛍️', desc: getPOIs('shopping').length + ' 个商圈', bgColor: '#E3F2FD' },
  { id: 'event', name: '活动', emoji: '🎉', desc: getPOIs('event').length + ' 个活动', bgColor: '#FCE4EC' }
]

const hotPOIs = ref(getMixedTopRated(6))

function goList(cat) {
  uni.navigateTo({ url: '/pages/list/list?category=' + cat.id + '&name=' + encodeURIComponent(cat.name) })
}

function goDetail(id) {
  if (!id || id === 'undefined') return
  uni.navigateTo({ url: '/pages/detail/detail?id=' + id })
}
</script>

<style lang="scss" scoped>
.page-category {
  min-height: 100vh;
}

/* 分类网格 */
.category-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
  padding: 24rpx;
}
.category-item {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 28rpx 20rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.category-icon {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.category-emoji {
  font-size: 48rpx;
}
.category-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
  margin-top: 16rpx;
}
.category-desc {
  font-size: 22rpx;
  color: #999;
  margin-top: 8rpx;
}

/* 分区 */
.section {
  padding: 0 24rpx;
  margin-top: 8rpx;
}
.section-header {
  padding: 16rpx 0;
}
.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}

/* 热门推荐卡片 */
.hot-list {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}
.hot-card {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8rpx;
  background-color: #fff;
  border-radius: 16rpx;
  padding: 20rpx 24rpx;
}
.hot-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.hot-rating {
  font-size: 24rpx;
  color: #F5A623;
}
.hot-tag {
  font-size: 20rpx;
  color: #2B8F4E;
  background-color: #E8F5E9;
  padding: 2rpx 12rpx;
  border-radius: 16rpx;
}
</style>
