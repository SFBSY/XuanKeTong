<script setup>
import { ref, computed } from 'vue'
import { courses } from '../data/courses.js'
import CourseListItem from '../components/CourseListItem.vue'
import AbilityRadar from '../components/AbilityRadar.vue'

// 六维能力画像（数值为演示数据，可随意调整）
const dimensions = [
  { id: 'ai', label: '人工智能', value: 68 },
  { id: 'backend', label: '后端开发', value: 55 },
  { id: 'frontend', label: '前端开发', value: 92 },
  { id: 'data', label: '数据科学', value: 60 },
  { id: 'product', label: '产品设计', value: 74 },
  { id: 'academic', label: '学术深造', value: 46 },
]

const recMap = {
  ai: { courses: [16, 2, 24, 1, 6, 14], steps: ['打好数学与 Python 基础', '掌握数据结构与算法', '学习机器学习核心理论', '参与科研或竞赛项目'] },
  backend: { courses: [1, 2, 11, 5, 10, 15], steps: ['掌握一门后端语言', '学习数据库与网络', '动手完成 CRUD 项目', '了解分布式与部署'] },
  frontend: { courses: [1, 2, 15, 11, 5, 18], steps: ['HTML/CSS/JS 基础', '掌握主流框架（Vue/React）', '完成作品集项目', '了解工程化与性能优化'] },
  data: { courses: [1, 6, 14, 9, 11, 16], steps: ['Python 与统计学基础', '数据清洗与可视化', '机器学习建模', '完成数据分析项目'] },
  product: { courses: [15, 12, 22, 4, 19, 18], steps: ['建立产品思维与审美', '学习用户研究与交互设计', '掌握原型工具', '参与真实产品实践'] },
  academic: { courses: [9, 6, 14, 2, 24, 20], steps: ['夯实数学与理论基础', '深入核心专业课', '参与导师科研课题', '准备保研/考研与论文'] },
}

const selected = ref('frontend')

function selectInterest(id) {
  selected.value = id
}

const recommendedCourses = computed(() =>
  recMap[selected.value].courses
    .slice(0, 8)
    .map((cid) => courses.find((c) => c.id === cid))
)

const recommendedCredits = computed(() =>
  recommendedCourses.value.reduce((s, c) => s + c.credits, 0)
)

const roadmap = computed(() => {
  const dim = dimensions.find((d) => d.id === selected.value)
  return recMap[selected.value].steps.map((text) => ({
    text,
    interest: dim?.label || '',
  }))
})
</script>

<template>
  <div class="dev-page">
    <section class="page-hero">
      <div class="hero-deco" aria-hidden="true"></div>
      <div class="container">
        <nav class="breadcrumb">
          <RouterLink to="/">首页</RouterLink>
          <span class="crumb-sep">/</span>
          <span>个人发展推荐</span>
        </nav>
        <h1 class="page-title">个人发展推荐</h1>
        <p class="page-desc">结合专业、兴趣与学分情况，个性化推荐课程与发展方向，走好每一步。</p>
      </div>
    </section>

    <section class="section body-section">
      <div class="container">
        <!-- 个人画像 -->
        <div class="profile-card">
          <h3 class="profile-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2" />
            </svg>
            个人画像
          </h3>

          <div class="profile-body">
            <!-- 六维能力画像（左） -->
            <div class="profile-radar">
              <div class="radar-head">
                <span class="radar-title">六维能力画像</span>
                <span class="radar-hint">点击维度查看推荐</span>
              </div>
              <AbilityRadar :dimensions="dimensions" :selected-id="selected" @select="selectInterest" />
            </div>

            <!-- 发展路径建议（右） -->
            <div class="roadmap-panel">
              <h3 class="roadmap-title">发展路径建议</h3>
              <p class="roadmap-sub">按推荐顺序循序渐进，逐步达成目标。</p>
              <ol v-if="roadmap.length" class="timeline">
                <li v-for="(s, i) in roadmap" :key="s.text" class="timeline-item">
                  <span class="timeline-dot">{{ i + 1 }}</span>
                  <div class="timeline-body">
                    <p class="timeline-text">{{ s.text }}</p>
                    <span v-if="s.interest" class="timeline-tag">{{ s.interest }}</span>
                  </div>
                </li>
              </ol>
              <div v-else class="empty-mini">请先选择兴趣方向</div>
            </div>
          </div>
        </div>

        <!-- 推荐课程 -->
        <div class="rec-main">
          <div class="rec-head">
            <h3 class="rec-title">为你推荐</h3>
            <span class="rec-summary">共 {{ recommendedCourses.length }} 门 · 合计 {{ recommendedCredits }} 学分</span>
          </div>

          <div v-if="recommendedCourses.length" class="rec-list">
            <div v-for="c in recommendedCourses" :key="c.id" class="rec-row">
              <CourseListItem :course="c" />
            </div>
          </div>

          <div v-else class="empty-state">
            <h3>先选择兴趣方向</h3>
            <p>在上方选择你感兴趣的方向，我们会为你推荐合适的课程。</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dev-page {
  background:
    linear-gradient(rgba(255, 255, 255, 0.4), rgba(246, 240, 251, 0.54)),
    url('../picture/3.jpg') center / cover no-repeat;
}

.page-hero {
  position: relative; overflow: hidden; padding: 32px 0 32px;
  background: transparent; border-bottom: 1px solid var(--border);
}
.hero-deco {
  position: absolute; inset: 0;
  background:
    radial-gradient(520px 320px at 8% -10%, rgba(139, 92, 246, 0.14), transparent 60%),
    radial-gradient(560px 360px at 95% 0%, rgba(168, 85, 247, 0.12), transparent 60%);
  pointer-events: none;
}
.breadcrumb { position: relative; display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--text-muted); margin-bottom: 12px; }
.breadcrumb a:hover { color: var(--primary); }
.crumb-sep { color: var(--text-faint); }
.page-title { position: relative; font-size: clamp(24px, 3.2vw, 34px); font-weight: 800; letter-spacing: -0.02em; line-height: 1.2; margin-bottom: 8px; }
.page-desc { position: relative; font-size: 15px; color: var(--text-muted); max-width: 640px; }

.body-section { padding-top: 40px; }

.profile-card {
  padding: 24px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); margin-bottom: 24px;
}
.profile-title { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 700; margin-bottom: 18px; }
.profile-title svg { width: 20px; height: 20px; color: var(--primary); flex-shrink: 0; }

.profile-body { display: flex; align-items: stretch; gap: 32px; }

/* 六维雷达图（左侧，占据剩余空间并居中） */
.profile-radar { flex: 1; min-width: 0; }
.radar-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin: 0 auto 8px; max-width: 420px; }
.radar-title { font-size: 14px; font-weight: 700; }
.radar-hint { font-size: 12px; color: var(--text-faint); }

/* 发展路径建议（最右端，固定宽度） */
.roadmap-panel { flex-shrink: 0; width: 320px; border-left: 1px solid var(--border); padding-left: 32px; }
.rec-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 16px; flex-wrap: wrap; }
.rec-title { font-size: 18px; font-weight: 700; }
.rec-summary { font-size: 13px; color: var(--text-muted); }
.rec-list { display: flex; flex-direction: column; gap: 16px; }

/* 每次进入页面时，推荐课程从上往下依次弹出 */
.rec-row {
  animation: rec-drop-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

.rec-row:nth-child(1) { animation-delay: 0s; }
.rec-row:nth-child(2) { animation-delay: 0.08s; }
.rec-row:nth-child(3) { animation-delay: 0.16s; }
.rec-row:nth-child(4) { animation-delay: 0.24s; }
.rec-row:nth-child(5) { animation-delay: 0.32s; }
.rec-row:nth-child(6) { animation-delay: 0.4s; }
.rec-row:nth-child(7) { animation-delay: 0.48s; }
.rec-row:nth-child(8) { animation-delay: 0.56s; }

@keyframes rec-drop-in {
  from {
    opacity: 0;
    transform: translateY(-28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.roadmap-title { font-size: 16px; font-weight: 700; }
.roadmap-sub { font-size: 13px; color: var(--text-muted); margin-bottom: 20px; margin-top: 4px; }
.timeline { list-style: none; display: flex; flex-direction: column; gap: 0; }
.timeline-item { position: relative; display: flex; gap: 14px; padding-bottom: 22px; }
.timeline-item::before { content: ''; position: absolute; left: 13px; top: 30px; bottom: 4px; width: 2px; background: var(--border); }
.timeline-item:last-child { padding-bottom: 0; }
.timeline-item:last-child::before { display: none; }
.timeline-dot { display: grid; place-items: center; width: 28px; height: 28px; font-size: 13px; font-weight: 800; color: #fff; background: var(--gradient); border-radius: 50%; flex-shrink: 0; z-index: 1; }
.timeline-body { display: flex; flex-direction: column; gap: 4px; }
.timeline-text { font-size: 14px; font-weight: 600; line-height: 1.5; }
.timeline-tag { align-self: flex-start; padding: 2px 8px; font-size: 12px; color: var(--primary); background: var(--primary-soft); border-radius: 999px; }

.empty-state { text-align: center; padding: 60px 24px; background: var(--surface); border: 1px dashed var(--border); border-radius: var(--radius); }
.empty-state h3 { font-size: 16px; font-weight: 700; margin-bottom: 6px; }
.empty-state p { font-size: 14px; color: var(--text-muted); }
.empty-mini { font-size: 14px; color: var(--text-muted); text-align: center; padding: 20px 0; }

@media (max-width: 720px) {
  .profile-body { flex-direction: column; align-items: stretch; }
  .profile-radar { flex: none; width: 100%; }
  .roadmap-panel { flex: none; width: 100%; border-left: none; padding-left: 0; border-top: 1px solid var(--border); padding-top: 24px; }
}
</style>
