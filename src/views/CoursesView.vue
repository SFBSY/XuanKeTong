<script setup>
import { ref, computed, watch } from 'vue'
import { courses } from '../data/courses.js'
import HotCourses from '../components/HotCourses.vue'
import CourseListItem from '../components/CourseListItem.vue'

const categories = ['全部', '公共必修', '专业必修', '通识选修', '专业选修']

const sortOptions = [
  { label: '综合排序', value: 'default' },
  { label: '评分最高', value: 'rating' },
  { label: '选课人数最多', value: 'students' },
  { label: '评价最多', value: 'reviews' },
]

const query = ref('')
const activeCategory = ref('全部')
const sortBy = ref('default')
const visibleCount = ref(9)

watch([query, activeCategory, sortBy], () => {
  visibleCount.value = 9
})

const filteredCourses = computed(() => {
  const q = query.value.trim().toLowerCase()
  return courses.filter((c) => {
    const matchCategory = activeCategory.value === '全部' || c.category === activeCategory.value
    const matchQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.teacher.toLowerCase().includes(q) ||
      c.college.toLowerCase().includes(q) ||
      c.tags.some((t) => t.toLowerCase().includes(q))
    return matchCategory && matchQuery
  })
})

const sortedCourses = computed(() => {
  const list = [...filteredCourses.value]
  switch (sortBy.value) {
    case 'rating':
      return list.sort((a, b) => b.rating - a.rating || b.students - a.students)
    case 'students':
      return list.sort((a, b) => b.students - a.students)
    case 'reviews':
      return list.sort((a, b) => b.reviews - a.reviews)
    default:
      return list.sort((a, b) => b.rating - a.rating || b.students - a.students)
  }
})

const displayedCourses = computed(() => sortedCourses.value.slice(0, visibleCount.value))
const hasMore = computed(() => visibleCount.value < sortedCourses.value.length)

function loadMore() {
  visibleCount.value += 9
}
</script>

<template>
  <div class="courses-page">
    <!-- 页面头图 -->
    <section class="page-hero">
      <div class="hero-deco" aria-hidden="true"></div>
      <div class="container">
        <nav class="breadcrumb">
          <RouterLink to="/">首页</RouterLink>
          <span class="crumb-sep">/</span>
          <span>大众课程推荐</span>
        </nav>
        <h1 class="page-title">大众课程推荐</h1>
        <p class="page-desc">
          基于评分、口碑与选课热度，聚合全校热门课程榜单，帮你快速锁定好课。
        </p>
      </div>
    </section>

    <!-- 主体 -->
    <section class="section course-section">
      <div class="container">
        <!-- 筛选栏 -->
        <div class="filter-bar">
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input v-model="query" type="text" placeholder="搜索课程、老师或学院…" />
          </div>

          <div class="filter-actions">
            <div class="category-tabs">
              <button
                v-for="cat in categories"
                :key="cat"
                class="cat-tab"
                :class="{ active: activeCategory === cat }"
                @click="activeCategory = cat"
              >
                {{ cat }}
              </button>
            </div>

            <div class="sort-box">
              <label class="sort-label" for="sort">排序</label>
              <select id="sort" v-model="sortBy">
                <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">
                  {{ opt.label }}
                </option>
              </select>
            </div>
          </div>
        </div>

        <!-- 课程列表 + 榜单 -->
        <div class="content-grid">
          <div class="courses-main">
            <p class="result-count">共找到 <strong>{{ sortedCourses.length }}</strong> 门课程</p>

            <div v-if="displayedCourses.length" class="courses-list">
              <div v-for="c in displayedCourses" :key="c.id" class="course-row">
                <CourseListItem :course="c" />
              </div>
            </div>

            <div v-else class="empty-state">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.35-4.35M8 11h6" />
                </svg>
              </div>
              <h3>没有找到相关课程</h3>
              <p>换个关键词或分类试试看。</p>
              <button class="btn btn-outline" @click="query = ''; activeCategory = '全部'">清空筛选</button>
            </div>

            <div v-if="hasMore" class="load-more">
              <button class="btn btn-outline" @click="loadMore">加载更多</button>
            </div>
          </div>

          <!-- 侧边热门课程滚动列表 -->
          <aside class="rank-sidebar">
            <HotCourses />
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.courses-page {
  background:
    radial-gradient(880px 540px at 100% 12%, rgba(99, 102, 241, 0.22), transparent 62%),
    radial-gradient(760px 480px at -6% 46%, rgba(168, 85, 247, 0.18), transparent 62%),
    radial-gradient(700px 460px at 52% 100%, rgba(245, 158, 11, 0.15), transparent 62%),
    linear-gradient(180deg, #eef2ff 0%, #f5f3ff 32%, var(--bg) 100%);
}

/* 页面头图 */
.page-hero {
  position: relative;
  overflow: hidden;
  padding: 32px 0 32px;
  background: var(--gradient-soft);
  border-bottom: 1px solid var(--border);
}

.hero-deco {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(520px 320px at 8% -10%, rgba(99, 102, 241, 0.14), transparent 60%),
    radial-gradient(560px 360px at 95% 0%, rgba(168, 85, 247, 0.12), transparent 60%);
  pointer-events: none;
}

.breadcrumb {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--text-muted);
  margin-bottom: 12px;
}

.breadcrumb a:hover {
  color: var(--primary);
}

.crumb-sep {
  color: var(--text-faint);
}

.page-title {
  position: relative;
  font-size: clamp(24px, 3.2vw, 34px);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin-bottom: 8px;
}

.page-desc {
  position: relative;
  font-size: 15px;
  color: var(--text-muted);
  max-width: 640px;
}

/* 主体 */
.course-section {
  padding-top: 40px;
}

.filter-bar {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 32px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 18px;
  height: 54px;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.search-box:focus-within {
  border-color: var(--primary);
  box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
}

.search-box svg {
  width: 20px;
  height: 20px;
  color: var(--text-faint);
  flex-shrink: 0;
}

.search-box input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 15px;
  font-family: inherit;
  color: var(--text);
  background: transparent;
}

.search-box input::placeholder {
  color: var(--text-faint);
}

.filter-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.category-tabs {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.cat-tab {
  padding: 9px 18px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-muted);
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 999px;
  transition: all 0.15s ease;
}

.cat-tab:hover {
  color: var(--primary);
  border-color: #c7d2fe;
}

.cat-tab.active {
  color: #fff;
  background: var(--gradient);
  border-color: transparent;
  box-shadow: var(--shadow-md);
}

.sort-box {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sort-label {
  font-size: 14px;
  color: var(--text-muted);
  white-space: nowrap;
}

.sort-box select {
  padding: 9px 14px;
  font-size: 14px;
  font-weight: 600;
  font-family: inherit;
  color: var(--text);
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 10px;
  outline: none;
  cursor: pointer;
  transition: border-color 0.15s ease;
}

.sort-box select:focus {
  border-color: var(--primary);
}

/* 内容网格 */
.content-grid {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 32px;
  align-items: start;
}

.result-count {
  font-size: 14px;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.result-count strong {
  color: var(--primary);
}

.courses-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 每次进入页面时，课程卡片从上往下依次弹出 */
.course-row {
  animation: course-drop-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

.course-row:nth-child(1) { animation-delay: 0s; }
.course-row:nth-child(2) { animation-delay: 0.08s; }
.course-row:nth-child(3) { animation-delay: 0.16s; }
.course-row:nth-child(4) { animation-delay: 0.24s; }
.course-row:nth-child(5) { animation-delay: 0.32s; }
.course-row:nth-child(6) { animation-delay: 0.4s; }
.course-row:nth-child(7) { animation-delay: 0.48s; }
.course-row:nth-child(8) { animation-delay: 0.56s; }
.course-row:nth-child(9) { animation-delay: 0.64s; }

@keyframes course-drop-in {
  from {
    opacity: 0;
    transform: translateY(-28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 空状态 */
.empty-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: 72px 24px;
  background: #fff;
  border: 1px dashed var(--border);
  border-radius: var(--radius-lg);
}

.empty-icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  margin: 0 auto 20px;
  border-radius: 50%;
  background: var(--primary-soft);
  color: var(--primary);
}

.empty-icon svg {
  width: 28px;
  height: 28px;
}

.empty-state h3 {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
}

.empty-state p {
  font-size: 14px;
  color: var(--text-muted);
  margin-bottom: 24px;
}

/* 加载更多 */
.load-more {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 26px;
  font-size: 15px;
  font-weight: 600;
  border-radius: 12px;
  transition: transform 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}

.btn:active {
  transform: translateY(1px);
}

.btn-outline {
  color: var(--text);
  border: 1.5px solid var(--border);
  background: #fff;
}

.btn-outline:hover {
  border-color: var(--primary);
  color: var(--primary);
}

/* 侧边热门课程 */
.rank-sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
  position: sticky;
  top: 88px;
}

/* 响应式 */
@media (max-width: 1100px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  .rank-sidebar {
    position: static;
    flex-direction: row;
  }
}

@media (max-width: 720px) {
  .filter-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .sort-box {
    justify-content: space-between;
  }

  .sort-box select {
    flex: 1;
  }

  .rank-sidebar {
    flex-direction: column;
  }
}
</style>
