<script setup>
import { ref, computed } from 'vue'
import { courses } from '../data/courses.js'
import CourseListItem from '../components/CourseListItem.vue'

const majorOptions = ['计算机科学与技术', '软件工程', '电子信息工程', '工商管理', '英语']
const gradeOptions = ['大一', '大二', '大三', '大四']

const interests = [
  { id: 'ai', label: '人工智能', emoji: '🤖' },
  { id: 'backend', label: '后端开发', emoji: '🛠️' },
  { id: 'frontend', label: '前端开发', emoji: '🎨' },
  { id: 'data', label: '数据科学', emoji: '📊' },
  { id: 'product', label: '产品设计', emoji: '💡' },
  { id: 'academic', label: '学术深造', emoji: '📚' },
]

const recMap = {
  ai: { courses: [16, 2, 24, 1, 6, 14], steps: ['打好数学与 Python 基础', '掌握数据结构与算法', '学习机器学习核心理论', '参与科研或竞赛项目'] },
  backend: { courses: [1, 2, 11, 5, 10, 15], steps: ['掌握一门后端语言', '学习数据库与网络', '动手完成 CRUD 项目', '了解分布式与部署'] },
  frontend: { courses: [1, 2, 15, 11, 5, 18], steps: ['HTML/CSS/JS 基础', '掌握主流框架（Vue/React）', '完成作品集项目', '了解工程化与性能优化'] },
  data: { courses: [1, 6, 14, 9, 11, 16], steps: ['Python 与统计学基础', '数据清洗与可视化', '机器学习建模', '完成数据分析项目'] },
  product: { courses: [15, 12, 22, 4, 19, 18], steps: ['建立产品思维与审美', '学习用户研究与交互设计', '掌握原型工具', '参与真实产品实践'] },
  academic: { courses: [9, 6, 14, 2, 24, 20], steps: ['夯实数学与理论基础', '深入核心专业课', '参与导师科研课题', '准备保研/考研与论文'] },
}

const major = ref('计算机科学与技术')
const grade = ref('大二')
const selected = ref('ai')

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
  const interest = interests.find((i) => i.id === selected.value)
  return recMap[selected.value].steps.map((text) => ({
    text,
    interest: interest?.label || '',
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
            你的画像
          </h3>
          <div class="profile-row">
            <div class="field">
              <label for="major">专业</label>
              <select id="major" v-model="major">
                <option v-for="m in majorOptions" :key="m" :value="m">{{ m }}</option>
              </select>
            </div>
            <div class="field">
              <label for="grade">年级</label>
              <select id="grade" v-model="grade">
                <option v-for="g in gradeOptions" :key="g" :value="g">{{ g }}</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label class="field-label">兴趣方向</label>
            <div class="interest-chips">
              <button
                v-for="it in interests"
                :key="it.id"
                class="interest-chip"
                :class="{ active: selected === it.id }"
                @click="selectInterest(it.id)"
              >
                <span class="emoji">{{ it.emoji }}</span>
                {{ it.label }}
              </button>
            </div>
          </div>
        </div>

        <div class="content-grid">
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

          <!-- 发展路径 -->
          <aside class="roadmap-card">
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
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dev-page {
  background:
    radial-gradient(880px 540px at 0% 10%, rgba(99, 102, 241, 0.22), transparent 62%),
    radial-gradient(760px 480px at 105% 42%, rgba(245, 158, 11, 0.16), transparent 62%),
    radial-gradient(700px 460px at 40% 100%, rgba(168, 85, 247, 0.18), transparent 62%),
    linear-gradient(180deg, #eef2ff 0%, #f5f3ff 32%, var(--bg) 100%);
}

.page-hero {
  position: relative; overflow: hidden; padding: 32px 0 32px;
  background: var(--gradient-soft); border-bottom: 1px solid var(--border);
}
.hero-deco {
  position: absolute; inset: 0;
  background:
    radial-gradient(520px 320px at 8% -10%, rgba(99, 102, 241, 0.14), transparent 60%),
    radial-gradient(560px 360px at 95% 0%, rgba(168, 85, 247, 0.12), transparent 60%);
  pointer-events: none;
}
.breadcrumb { position: relative; display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--text-muted); margin-bottom: 12px; }
.breadcrumb a:hover { color: var(--primary); }
.crumb-sep { color: var(--text-faint); }
.page-title { position: relative; font-size: clamp(24px, 3.2vw, 34px); font-weight: 800; letter-spacing: -0.02em; line-height: 1.2; margin-bottom: 8px; }
.page-desc { position: relative; font-size: 15px; color: var(--text-muted); max-width: 640px; }

.body-section { padding-top: 40px; }

.profile-card { padding: 24px; background: #fff; border: 1px solid var(--border); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); margin-bottom: 24px; }
.profile-title { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 700; margin-bottom: 18px; }
.profile-title svg { width: 20px; height: 20px; color: var(--primary); }
.profile-row { display: flex; gap: 16px; margin-bottom: 16px; flex-wrap: wrap; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field label, .field-label { font-size: 13px; color: var(--text-muted); }
.field select {
  min-width: 200px; padding: 10px 14px; font-size: 14px; font-family: inherit; font-weight: 600;
  color: var(--text); border: 1px solid var(--border); border-radius: 10px; outline: none; cursor: pointer;
}
.field select:focus { border-color: var(--primary); }
.interest-chips { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 6px; }
.interest-chip {
  display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; font-size: 14px; font-weight: 600;
  color: var(--text-muted); background: #fff; border: 1px solid var(--border); border-radius: 999px;
  transition: all 0.15s ease;
}
.interest-chip .emoji { font-size: 16px; }
.interest-chip:hover { color: var(--primary); border-color: #c7d2fe; }
.interest-chip.active { color: #fff; background: var(--gradient); border-color: transparent; box-shadow: var(--shadow-md); }

.content-grid { display: grid; grid-template-columns: 1fr 320px; gap: 24px; align-items: start; }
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

.roadmap-card { padding: 24px; background: #fff; border: 1px solid var(--border); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); position: sticky; top: 88px; }
.roadmap-title { font-size: 18px; font-weight: 700; }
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

.empty-state { text-align: center; padding: 60px 24px; background: #fff; border: 1px dashed var(--border); border-radius: var(--radius); }
.empty-state h3 { font-size: 16px; font-weight: 700; margin-bottom: 6px; }
.empty-state p { font-size: 14px; color: var(--text-muted); }
.empty-mini { font-size: 14px; color: var(--text-muted); text-align: center; padding: 20px 0; }

@media (max-width: 900px) {
  .content-grid { grid-template-columns: 1fr; }
  .roadmap-card { position: static; }
}
@media (max-width: 560px) {
  .field select { width: 100%; }
}
</style>
