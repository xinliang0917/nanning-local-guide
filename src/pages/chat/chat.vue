﻿<template>
  <view class="page-chat">
    <!-- 聊天消息区域 -->
    <scroll-view class="chat-messages" scroll-y :scroll-top="scrollTop" @tap="hideKeyboard">
      <!-- 系统欢迎消息 -->
      <view class="message-row message-system">
        <view class="message-avatar">🤖</view>
        <view class="message-bubble system-bubble">
          <text class="message-text">你好！我是你的南宁地陪小助手 🙌</text>
          <text class="message-text">我可以帮你：</text>
          <text class="message-text">• 推荐附近好吃好玩的</text>
          <text class="message-text">• 规划南宁游玩路线</text>
          <text class="message-text">• 解答南宁吃喝玩乐的问题</text>
          <text class="message-text" style="margin-top: 8rpx;">有什么想了解的吗？</text>
        </view>
      </view>
    </scroll-view>

    <!-- 底部输入区域 -->
    <view class="chat-input-area">
      <view class="input-wrapper">
        <input
          class="chat-input"
          type="text"
          v-model="inputText"
          placeholder="输入你的问题..."
          :disabled="true"
          confirm-type="send"
        />
      </view>
      <view class="send-btn" @tap="onSend">
        <text class="send-icon">➤</text>
      </view>
    </view>

    <!-- 底部提示 -->
    <view class="chat-hint">
      <text class="hint-text">AI 地陪功能即将上线</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const inputText = ref('')
const scrollTop = ref(0)

function hideKeyboard() {
  uni.hideKeyboard()
}

function onSend() {
  uni.showToast({
    title: 'AI 地陪即将上线',
    icon: 'none',
    duration: 2000
  })
}
</script>

<style lang="scss" scoped>
.page-chat {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

/* 消息区域 */
.chat-messages {
  flex: 1;
  padding: 24rpx;
  overflow-y: auto;
}
.message-row {
  display: flex;
  margin-bottom: 24rpx;
}
.message-system {
  align-items: flex-start;
}
.message-avatar {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  background-color: #E8F5E9;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  flex-shrink: 0;
}
.message-bubble {
  max-width: 70%;
  padding: 20rpx 24rpx;
  border-radius: 16rpx;
  margin-left: 16rpx;
}
.system-bubble {
  background-color: #F0F0F0;
  border-bottom-left-radius: 4rpx;
}
.message-text {
  display: block;
  font-size: 28rpx;
  color: #333;
  line-height: 1.6;
}

/* 输入区域 */
.chat-input-area {
  display: flex;
  align-items: center;
  padding: 16rpx 24rpx;
  background-color: #fff;
  border-top: 1rpx solid #eee;
}
.input-wrapper {
  flex: 1;
  height: 72rpx;
  background-color: #F5F5F5;
  border-radius: 36rpx;
  padding: 0 24rpx;
  display: flex;
  align-items: center;
}
.chat-input {
  width: 100%;
  font-size: 28rpx;
  color: #333;
}
.send-btn {
  width: 72rpx;
  height: 72rpx;
  background-color: #2B8F4E;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 16rpx;
  flex-shrink: 0;
}
.send-icon {
  color: #fff;
  font-size: 32rpx;
}

/* 底部提示 */
.chat-hint {
  text-align: center;
  padding: 12rpx 0 20rpx;
  background-color: #fff;
}
.hint-text {
  font-size: 22rpx;
  color: #ccc;
}
</style>
