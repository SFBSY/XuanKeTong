<script setup>
defineProps({
  course: { type: Object, required: true },
})

const toneMap = {
  公共必修: 'cat-public',
  专业必修: 'cat-major',
  通识选修: 'cat-general',
  专业选修: 'cat-elective',
}

function tone(category) {
  return toneMap[category] || ''
}

function formatNum(n) {
  if (n >= 10000) return (n / 10000).toFixed(1) + ' 万'
  return n.toLocaleString('zh-CN')
}
</script>

<template>
  <RouterLink :to="`/reviews/${course.id}`" class="course-item">
    <!-- 左侧：核心信息 -->
    <div class="item-main">
      <div class="item-top">
        <span class="cat-badge" :class="tone(course.category)">{{ course.category }}</span>
        <h3 class="item-name">{{ course.name }}</h3>
      </div>

      <p class="item-meta">
        <span class="meta-teacher">{{ course.teacher }}</span>
        <span class="meta-sep">·</span>
        <span>{{ course.college }}</span>
      </p>

      <div class="item-tags">
        <span v-for="t in course.tags" :key="t" class="tag">{{ t }}</span>
      </div>
    </div>

    <!-- 中部：数据指标 -->
    <div class="item-stats">
      <span class="stat rating">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
        {{ course.rating }}
      </span>

      <span class="stat" title="学分">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
        {{ course.credits }} 学分
      </span>

      <span class="stat" title="选课人数">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
        {{ formatNum(course.students) }} 人
      </span>

      <span class="stat" title="评价数">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        {{ formatNum(course.reviews) }} 评价
      </span>
    </div>

    <!-- 右侧：动作 -->
    <span class="item-action">
      查看评价
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </span>
  </RouterLink>
</template>

<style scoped>
.course-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 18px 24px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: inherit;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.course-item::before {
  content: '';
  position: absolute;
  left: 0;
  top: 20%;
  bottom: 20%;
  width: 4px;
  border-radius: 0 4px 4px 0;
  background: var(--gradient);
  opacity: 0;
  transform: scaleY(0.4);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.course-item:hover {
  transform: translateX(4px);
  box-shadow: var(--shadow-md);
  border-color: #d9c6f4;
}

.course-item:hover::before {
  opacity: 1;
  transform: scaleY(1);
}

/* 左侧核心信息 */
.item-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.item-top {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.cat-badge {
  padding: 4px 11px;
  font-size: 12px;
  font-weight: 700;
  border-radius: 999px;
  white-space: nowrap;
}

.cat-badge.cat-public   { color: #7c3aed; background: #f3e8ff; }
.cat-badge.cat-major    { color: #7c3aed; background: #f3e8ff; }
.cat-badge.cat-general  { color: #059669; background: #ecfdf5; }
.cat-badge.cat-elective { color: #b7791f; background: #fef3c7; }

.item-name {
  font-size: 17px;
  font-weight: 700;
  line-height: 1.3;
}

.item-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--text-muted);
}

.meta-teacher {
  font-weight: 600;
  color: var(--text);
}

.meta-sep {
  color: var(--text-faint);
}

.item-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  padding: 3px 9px;
  font-size: 12px;
  color: var(--text-muted);
  background: var(--bg);
  border-radius: 6px;
}

/* 中部指标 */
.item-stats {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
  flex-wrap: wrap;
}

.stat {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  color: var(--text-muted);
  white-space: nowrap;
}

.stat svg {
  width: 15px;
  height: 15px;
  color: var(--text-faint);
  flex-shrink: 0;
}

.stat.rating {
  font-size: 17px;
  font-weight: 800;
  color: #f0a500;
}

.stat.rating svg {
  width: 16px;
  height: 16px;
  color: #f0a500;
}

/* 右侧动作 */
.item-action {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 9px 16px;
  font-size: 13px;
  font-weight: 600;
  color: var(--primary);
  background: var(--primary-soft);
  border-radius: 999px;
  white-space: nowrap;
  flex-shrink: 0;
  transition: gap 0.15s ease, background 0.15s ease;
}

.item-action svg {
  width: 14px;
  height: 14px;
}

.course-item:hover .item-action {
  gap: 8px;
}

/* 响应式 */
@media (max-width: 760px) {
  .course-item {
    flex-wrap: wrap;
    gap: 14px;
  }

  .item-action {
    width: 100%;
    justify-content: center;
  }
}
</style>
