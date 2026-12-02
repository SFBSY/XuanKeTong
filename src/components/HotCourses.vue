<script setup>
import { computed } from 'vue'

const courses = [
  { name: 'Python 程序设计', tag: '通识选修 · 2 学分', rating: '4.9' },
  { name: '数据结构与算法', tag: '专业必修 · 4 学分', rating: '4.8' },
  { name: '大学英语（四）', tag: '公共必修 · 3 学分', rating: '4.7' },
  { name: '心理学导论', tag: '通识选修 · 2 学分', rating: '4.9' },
  { name: '计算机网络', tag: '专业必修 · 4 学分', rating: '4.8' },
  { name: '线性代数', tag: '公共必修 · 4 学分', rating: '4.6' },
  { name: '大学物理（二）', tag: '公共必修 · 4 学分', rating: '4.5' },
  { name: '马克思主义基本原理', tag: '公共必修 · 3 学分', rating: '4.7' },
]

const loopCourses = computed(() => [...courses, ...courses])
</script>

<template>
  <div class="hot-panel">
    <div class="panel-head">
      <div>
        <p class="panel-label">热门课程</p>
        <p class="panel-sub">2026 秋季学期 · 实时更新</p>
      </div>
      <span class="chip">🔥 热门</span>
    </div>
    <div class="course-list">
      <div class="course-track">
        <div v-for="(c, i) in loopCourses" :key="i" class="course-item">
          <div class="course-info">
            <span class="course-name">{{ c.name }}</span>
            <span class="course-tag">{{ c.tag }}</span>
          </div>
          <span class="course-rating">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            {{ c.rating }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hot-panel {
  width: 100%;
  padding: 24px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.panel-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20px;
}

.panel-label {
  font-size: 16px;
  font-weight: 700;
}

.panel-sub {
  font-size: 13px;
  color: var(--text-faint);
  margin-top: 2px;
}

.chip {
  padding: 5px 12px;
  font-size: 13px;
  font-weight: 700;
  color: #b7791f;
  background: #fef3c7;
  border-radius: 999px;
  white-space: nowrap;
}

.course-list {
  height: 300px;
  overflow: hidden;
}

.course-track {
  display: flex;
  flex-direction: column;
  animation: course-scroll 20s linear infinite;
}

.course-track:hover {
  animation-play-state: paused;
}

@keyframes course-scroll {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-50%);
  }
}

.course-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 14px;
  margin-bottom: 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  flex-shrink: 0;
}

.course-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.course-name {
  font-size: 14px;
  font-weight: 700;
}

.course-tag {
  font-size: 12px;
  color: var(--text-faint);
}

.course-rating {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 15px;
  font-weight: 800;
  color: #f0a500;
  white-space: nowrap;
}

.course-rating svg {
  width: 15px;
  height: 15px;
}
</style>
