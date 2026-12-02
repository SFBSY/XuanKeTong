<script setup>
const messages = [
  '大学生选课，这一个网站就够了',
  '还不知道选什么？来看看课程推荐！',
  '不知道哪个老师好？看看其他同学怎么说',
  '要想学分高，学长来支招',
]

const items = [
  { text: messages[0], top: 4, duration: 18, delay: -2, tone: 'primary' },
  { text: messages[1], top: 17, duration: 22, delay: -9 },
  { text: messages[2], top: 30, duration: 20, delay: -14, tone: 'accent' },
  { text: messages[3], top: 43, duration: 24, delay: -4 },
  { text: messages[0], top: 56, duration: 19, delay: -11, tone: 'accent' },
  { text: messages[1], top: 69, duration: 23, delay: -17, tone: 'primary' },
  { text: messages[2], top: 82, duration: 21, delay: -7 },
]
</script>

<template>
  <div class="danmaku" aria-hidden="true">
    <span
      v-for="(item, i) in items"
      :key="i"
      class="danmaku-item"
      :class="item.tone"
      :style="{ top: item.top + '%', '--duration': item.duration + 's', '--delay': item.delay + 's' }"
    >
      {{ item.text }}
    </span>
  </div>
</template>

<style scoped>
.danmaku {
  position: absolute;
  top: auto;
  right: 0;
  bottom: 0;
  left: 0;
  height: 260px;
  overflow: hidden;
  pointer-events: none;
}

.danmaku-item {
  position: absolute;
  left: 0;
  white-space: nowrap;
  padding: 5px 16px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.25;
  color: var(--text-muted);
  background: rgba(237, 242, 251, 0.85);
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 999px;
  box-shadow: var(--shadow-sm);
  backdrop-filter: blur(4px);
  animation: danmaku-move var(--duration) linear var(--delay) infinite;
}

.danmaku-item.primary {
  color: var(--primary-700);
  background: rgba(238, 242, 255, 0.72);
  border-color: rgba(199, 210, 254, 0.9);
}

.danmaku-item.accent {
  color: #b45309;
  background: rgba(255, 251, 235, 0.72);
  border-color: rgba(253, 230, 138, 0.9);
}

@keyframes danmaku-move {
  from {
    transform: translateX(100vw);
  }
  to {
    transform: translateX(-100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .danmaku {
    display: none;
  }
}
</style>
