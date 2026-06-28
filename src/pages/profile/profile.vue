\xef\xbb\xbf\xef\xbb\xbf<template>
  <view class='page-profile'>
    <view class='user-header'>
      <view class='avatar'>👤</view>
      <text class='nickname'>我的南宁</text>
    </view>

    <view class='stats-row'>
      <view class='stat-item'>
        <text class='stat-num'>{{ favCount }}</text>
        <text class='stat-label'>收藏</text>
      </view>
      <view class='stat-item'>
        <text class='stat-num'>{{ histCount }}</text>
        <text class='stat-label'>足迹</text>
      </view>
    </view>

    <view class='section' v-if='favorites.length'>
      <view class='section-header'>
        <text class='section-title'>⭐ 我的收藏</text>
      </view>
      <view class='fav-list'>
        <view class='fav-item' v-for='item in favorites.slice(0, 8)' :key='item.id' @tap='goDetail(item.id)'>
          <view class='fav-info'>
            <text class='fav-name'>{{ item.name }}</text>
            <view class='fav-tags'>
              <text class='tag' v-for='tag in (item.tags || []).slice(0, 2)' :key='tag'>{{ tag }}</text>
            </view>
          </view>
          <text class='fav-rating'>⭐ {{ item.rating }}</text>
        </view>
      </view>
      <view class='empty-tip' v-if='!favorites.length'><text>暂无收藏</text></view>
    </view>

    <view class='section' v-if='history.length'>
      <view class='section-header'>
        <text class='section-title'>🗒️ 最近浏览</text>
      </view>
      <view class='history-list'>
        <view class='history-item' v-for='item in history.slice(0, 8)' :key='item.id' @tap='goDetail(item.id)'>
          <text class='history-name'>{{ item.name }}</text>
          <text class='history-time'>{{ timeAgo(item.visitedAt) }}</text>
        </view>
      </view>
      <view class='empty-tip' v-if='!history.length'><text>暂无浏览记录</text></view>
    </view>

    <view class='section'>
      <view class='section-header'>
        <text class='section-title'>⚙️ 设置</text>
      </view>
      <view class='menu-list'>
        <view class='menu-item' @tap='clearData'>
          <text class='menu-label'>清除本地数据</text>
          <text class='menu-arrow'>清除</text>
        </view>
        <view class='menu-item'>
          <text class='menu-label'>版本</text>
          <text class='menu-arrow'>v1.0.0</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getFavorites, getHistory, clearAll } from '@/utils/userService'

const favorites = ref([])
const history = ref([])
const favCount = computed(() => favorites.value.length)
const histCount = computed(() => history.value.length)

function refresh() {
  favorites.value = getFavorites()
  history.value = getHistory()
}

function goDetail(id) {
  if (!id) return
  uni.navigateTo({ url: '/pages/detail/detail?id=' + id })
}

function clearData() {
  uni.showModal({
    title: '确认清除',
    content: '将清除所有收藏和浏览记录',
    success: (r) => {
      if (r.confirm) { clearAll(); refresh(); uni.showToast({ title: '已清除', icon: 'success' }) }
    }
  })
}

function timeAgo(ts) {
  if (!ts) return ''
  const diff = Date.now() - ts
  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return Math.floor(diff / 60000) + '分钟前'
  if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前'
  return Math.floor(diff / 86400000) + '天前'
}

onMounted(refresh)
</script>

<style lang='scss' scoped>
.page-profile { min-height: 100vh; }

.user-header {
  display: flex; flex-direction: column; align-items: center;
  padding: 48rpx 24rpx 32rpx; background: linear-gradient(135deg, #2B8F4E, #3CB365); color: #fff;
}
.avatar {
  width: 120rpx; height: 120rpx; border-radius: 50%;
  background-color: rgba(255,255,255,0.2); display: flex;
  align-items: center; justify-content: center; font-size: 56rpx;
}
.nickname { font-size: 34rpx; font-weight: 600; margin-top: 16rpx; }
.bio { font-size: 24rpx; opacity: 0.7; margin-top: 8rpx; }

.stats-row {
  display: flex; margin: 32rpx 24rpx 0; gap: 16rpx;
}
.stat-item {
  flex: 1; background-color: #fff; border-radius: 16rpx;
  padding: 20rpx; display: flex; flex-direction: column; align-items: center;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06);
}
.stat-num { font-size: 36rpx; font-weight: 700; color: #2B8F4E; }
.stat-label { font-size: 22rpx; color: #999; margin-top: 4rpx; }

.section { margin: 20rpx 24rpx 0; }
.section-header { display: flex; justify-content: space-between; align-items: center; padding: 8rpx 0 12rpx; }
.section-title { font-size: 28rpx; font-weight: 600; color: #333; }

.fav-list { display: flex; flex-direction: column; gap: 10rpx; }
.fav-item {
  display: flex; align-items: center; background-color: #fff;
  border-radius: 12rpx; padding: 16rpx 20rpx;
}
.fav-info { flex: 1; min-width: 0; }
.fav-name { font-size: 26rpx; color: #333; font-weight: 500; display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fav-tags { display: flex; flex-wrap: wrap; gap: 6rpx; margin-top: 6rpx; }
.tag { font-size: 18rpx; color: #2B8F4E; background-color: #E8F5E9; padding: 2rpx 10rpx; border-radius: 14rpx; }
.fav-rating { font-size: 22rpx; color: #F5A623; margin-left: 12rpx; flex-shrink: 0; }

.history-list { display: flex; flex-direction: column; gap: 8rpx; }
.history-item {
  display: flex; align-items: center; background-color: #fff;
  border-radius: 12rpx; padding: 16rpx 20rpx;
}
.history-name { font-size: 26rpx; color: #333; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.history-time { font-size: 20rpx; color: #ccc; margin-left: 12rpx; flex-shrink: 0; }

.empty-tip { text-align: center; padding: 40rpx 0; font-size: 24rpx; color: #ccc; }

.menu-list { background-color: #fff; border-radius: 16rpx; padding: 8rpx 0; }
.menu-item { display: flex; justify-content: space-between; align-items: center; padding: 24rpx 24rpx; border-bottom: 1rpx solid #F5F5F5; }
.menu-item:last-child { border-bottom: none; }
.menu-label { font-size: 28rpx; color: #333; }
.menu-arrow { font-size: 24rpx; color: #999; }
</style>
