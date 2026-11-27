<script setup>
import { ref, computed } from 'vue'

const majors = [
  {
    id: 'cs',
    name: '计算机科学与技术',
    college: '计算机学院',
    degree: '工学学士',
    years: '4 年',
    code: '080901',
    objective: '培养掌握计算机软硬件基础理论，具备系统开发、算法设计与工程实践能力，能够在 IT 行业从事研发、设计与管理工作的高素质应用型人才。',
    credits: { required: 102, elective: 38, practice: 22 },
    modules: [
      { name: '公共必修', tone: 'public', courses: [['高等数学（一）', 5], ['线性代数', 4], ['概率论与数理统计', 3], ['大学英语（四）', 3], ['中国近现代史纲要', 3], ['马克思主义基本原理', 3], ['大学写作', 2], ['大学体育（篮球）', 1]] },
      { name: '专业必修', tone: 'major', courses: [['数据结构与算法', 4], ['计算机网络', 4], ['操作系统', 4], ['数据库原理', 3], ['编译原理', 4], ['数字电路', 3], ['算法设计与分析', 4], ['计算机组成原理', 3]] },
      { name: '专业选修', tone: 'elective', courses: [['软件工程', 3], ['人工智能导论', 2], ['计算机图形学', 2], ['信息安全导论', 2], ['分布式系统', 2]] },
      { name: '通识选修', tone: 'general', courses: [['心理学导论', 2], ['微观经济学', 2], ['摄影基础', 2], ['创业基础', 2], ['音乐鉴赏', 2]] },
    ],
  },
  {
    id: 'se',
    name: '软件工程',
    college: '计算机学院',
    degree: '工学学士',
    years: '4 年',
    code: '080902',
    objective: '培养掌握软件工程理论与方法，具备大型软件系统分析、设计、开发与测试能力，能够胜任软件项目全生命周期管理的高级工程技术人才。',
    credits: { required: 98, elective: 40, practice: 24 },
    modules: [
      { name: '公共必修', tone: 'public', courses: [['高等数学（一）', 5], ['线性代数', 4], ['大学英语（四）', 3], ['中国近现代史纲要', 3], ['马克思主义基本原理', 3], ['大学写作', 2]] },
      { name: '专业必修', tone: 'major', courses: [['软件工程', 3], ['数据结构与算法', 4], ['数据库原理', 3], ['计算机网络', 4], ['操作系统', 4], ['软件测试', 3], ['软件项目管理', 3]] },
      { name: '专业选修', tone: 'elective', courses: [['人工智能导论', 2], ['前端工程化', 2], ['移动应用开发', 3], ['云计算技术', 2], ['DevOps 实践', 2]] },
      { name: '通识选修', tone: 'general', courses: [['心理学导论', 2], ['创业基础', 2], ['摄影基础', 2], ['微观经济学', 2]] },
    ],
  },
  {
    id: 'ee',
    name: '电子信息工程',
    college: '电子学院',
    degree: '工学学士',
    years: '4 年',
    code: '080701',
    objective: '培养掌握电子技术与信息系统基础理论，具备电路设计、信号处理与嵌入式开发能力的高素质工程技术人才。',
    credits: { required: 104, elective: 36, practice: 20 },
    modules: [
      { name: '公共必修', tone: 'public', courses: [['高等数学（一）', 5], ['大学物理（二）', 4], ['线性代数', 4], ['大学英语（四）', 3], ['中国近现代史纲要', 3], ['马克思主义基本原理', 3]] },
      { name: '专业必修', tone: 'major', courses: [['数字电路', 3], ['模拟电路', 4], ['信号与系统', 4], ['通信原理', 3], ['电磁场与电磁波', 3], ['嵌入式系统', 3]] },
      { name: '专业选修', tone: 'elective', courses: [['人工智能导论', 2], ['物联网技术', 2], ['数字信号处理', 3], ['集成电路设计', 2]] },
      { name: '通识选修', tone: 'general', courses: [['微观经济学', 2], ['创业基础', 2], ['摄影基础', 2], ['心理学导论', 2]] },
    ],
  },
  {
    id: 'ba',
    name: '工商管理',
    college: '管理学院',
    degree: '管理学学士',
    years: '4 年',
    code: '120201',
    objective: '培养掌握现代企业管理理论，具备战略思维、组织协调与决策能力，能够在各类企业从事经营管理工作的复合型人才。',
    credits: { required: 96, elective: 44, practice: 20 },
    modules: [
      { name: '公共必修', tone: 'public', courses: [['大学英语（四）', 3], ['高等数学（一）', 5], ['中国近现代史纲要', 3], ['马克思主义基本原理', 3], ['大学写作', 2]] },
      { name: '专业必修', tone: 'major', courses: [['管理学原理', 3], ['微观经济学', 2], ['市场营销', 3], ['财务管理', 3], ['组织行为学', 3], ['运营管理', 3]] },
      { name: '专业选修', tone: 'elective', courses: [['创业基础', 2], ['人力资源管理', 2], ['电子商务', 2], ['商务谈判', 2], ['数据分析基础', 2]] },
      { name: '通识选修', tone: 'general', courses: [['心理学导论', 2], ['摄影基础', 2], ['音乐鉴赏', 2], ['人工智能导论', 2]] },
    ],
  },
  {
    id: 'en',
    name: '英语',
    college: '外国语学院',
    degree: '文学学士',
    years: '4 年',
    code: '050201',
    objective: '培养具备扎实英语语言功底，熟悉跨文化交际与国际商务知识，能够从事翻译、教学与涉外工作的应用型外语人才。',
    credits: { required: 92, elective: 48, practice: 20 },
    modules: [
      { name: '公共必修', tone: 'public', courses: [['中国近现代史纲要', 3], ['马克思主义基本原理', 3], ['大学写作', 2], ['大学体育（篮球）', 1], ['高等数学（一）', 5]] },
      { name: '专业必修', tone: 'major', courses: [['综合英语（四）', 4], ['英语听说', 3], ['英语写作', 3], ['翻译理论与实践', 3], ['英语语言学', 3], ['英美文学', 3]] },
      { name: '专业选修', tone: 'elective', courses: [['商务英语', 3], ['跨文化交际', 2], ['口译基础', 3], ['英语教学法', 2], ['第二外语（日语）', 2]] },
      { name: '通识选修', tone: 'general', courses: [['心理学导论', 2], ['音乐鉴赏', 2], ['创业基础', 2], ['微观经济学', 2]] },
    ],
  },
]

const activeMajor = ref('cs')

const selectedMajor = computed(() => majors.find((m) => m.id === activeMajor.value))

const totalCredits = computed(() => {
  const c = selectedMajor.value.credits
  return c.required + c.elective + c.practice
})

const creditSegments = computed(() => {
  const c = selectedMajor.value.credits
  const total = totalCredits.value
  const pct = (n) => Math.round((n / total) * 100)
  return [
    { label: '必修', value: c.required, pct: pct(c.required), cls: 'seg-required' },
    { label: '选修', value: c.elective, pct: pct(c.elective), cls: 'seg-elective' },
    { label: '实践', value: c.practice, pct: pct(c.practice), cls: 'seg-practice' },
  ]
})

const courseCount = computed(() =>
  selectedMajor.value.modules.reduce((s, m) => s + m.courses.length, 0)
)
</script>

<template>
  <div class="plan-page">
    <section class="page-hero">
      <div class="hero-deco" aria-hidden="true"></div>
      <div class="container">
        <nav class="breadcrumb">
          <RouterLink to="/">首页</RouterLink>
          <span class="crumb-sep">/</span>
          <span>人才培养方案</span>
        </nav>
        <h1 class="page-title">人才培养方案</h1>
        <p class="page-desc">收录各专业培养方案，必修、选修与学分要求清晰呈现，毕业规划心中有数。</p>
      </div>
    </section>

    <section class="section body-section">
      <div class="container">
        <!-- 专业选择 -->
        <div class="major-tabs">
          <button v-for="m in majors" :key="m.id" class="major-tab" :class="{ active: activeMajor === m.id }" @click="activeMajor = m.id">
            {{ m.name }}
          </button>
        </div>

        <!-- 学分结构 -->
        <div class="card credit-card">
          <div class="credit-head">
            <h3 class="card-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
              </svg>
              学分结构
            </h3>
            <span class="credit-total">总学分 <strong>{{ totalCredits }}</strong></span>
          </div>
          <div class="credit-bar">
            <div v-for="seg in creditSegments" :key="seg.label" class="seg" :class="seg.cls" :style="{ width: seg.pct + '%' }"></div>
          </div>
          <div class="credit-legend">
            <div v-for="seg in creditSegments" :key="seg.label" class="legend-item">
              <span class="legend-dot" :class="seg.cls"></span>
              <span class="legend-label">{{ seg.label }}</span>
              <span class="legend-value">{{ seg.value }} 学分</span>
            </div>
          </div>
        </div>

        <!-- 课程设置 -->
        <div class="modules-grid">
          <div v-for="mod in selectedMajor.modules" :key="mod.name" class="card module-card" :class="'tone-' + mod.tone">
            <div class="module-head">
              <h4 class="module-title">{{ mod.name }}</h4>
              <span class="module-count">{{ mod.courses.length }} 门</span>
            </div>
            <ul class="module-list">
              <li v-for="[name, credits] in mod.courses" :key="name" class="module-item">
                <span class="module-course">{{ name }}</span>
                <span class="module-credits">{{ credits }} 学分</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.plan-page {
  background:
    radial-gradient(880px 540px at 100% 12%, rgba(99, 102, 241, 0.22), transparent 62%),
    radial-gradient(760px 480px at -6% 42%, rgba(16, 185, 129, 0.16), transparent 62%),
    radial-gradient(700px 460px at 55% 100%, rgba(168, 85, 247, 0.18), transparent 62%),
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

.major-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px; }
.major-tab { padding: 9px 20px; font-size: 14px; font-weight: 600; color: var(--text-muted); background: #fff; border: 1px solid var(--border); border-radius: 999px; transition: all 0.15s ease; }
.major-tab:hover { color: var(--primary); border-color: #c7d2fe; }
.major-tab.active { color: #fff; background: var(--gradient); border-color: transparent; box-shadow: var(--shadow-md); }

.card { padding: 24px; background: #fff; border: 1px solid var(--border); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); }
.card-title { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 700; margin-bottom: 14px; }
.card-title svg { width: 20px; height: 20px; color: var(--primary); }

.credit-card { margin-bottom: 24px; }
.credit-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
.credit-total { font-size: 14px; color: var(--text-muted); }
.credit-total strong { font-size: 22px; font-weight: 800; color: var(--primary-700); margin-left: 4px; }
.credit-bar { display: flex; height: 22px; border-radius: 999px; overflow: hidden; margin-bottom: 18px; background: var(--bg); }
.seg { height: 100%; transition: width 0.3s ease; transform-origin: left; }

/* 每次进入页面时，学分条从左到右依次弹出 */
.seg { animation: seg-grow 0.6s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
.seg:nth-child(1) { animation-delay: 0s; }
.seg:nth-child(2) { animation-delay: 0.15s; }
.seg:nth-child(3) { animation-delay: 0.3s; }

@keyframes seg-grow {
  from { transform: scaleX(0); opacity: 0.4; }
  to { transform: scaleX(1); opacity: 1; }
}

.seg-required { background: linear-gradient(90deg, #6366f1, #8b5cf6); }
.seg-elective { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
.seg-practice { background: linear-gradient(90deg, #10b981, #34d399); }
.credit-legend { display: flex; gap: 28px; flex-wrap: wrap; }
.legend-item { display: flex; align-items: center; gap: 8px; font-size: 14px; }
.legend-dot { width: 12px; height: 12px; border-radius: 4px; }
.legend-dot.seg-required { background: #8b5cf6; }
.legend-dot.seg-elective { background: #fbbf24; }
.legend-dot.seg-practice { background: #34d399; }
.legend-label { color: var(--text-muted); }
.legend-value { font-weight: 700; }

.modules-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }

/* 每次进入页面时，课程模块卡片从上往下依次弹出 */
.module-card {
  animation: module-drop-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

.modules-grid .module-card:nth-child(1) { animation-delay: 0s; }
.modules-grid .module-card:nth-child(2) { animation-delay: 0.08s; }
.modules-grid .module-card:nth-child(3) { animation-delay: 0.16s; }
.modules-grid .module-card:nth-child(4) { animation-delay: 0.24s; }

@keyframes module-drop-in {
  from { opacity: 0; transform: translateY(-28px); }
  to { opacity: 1; transform: translateY(0); }
}

/* 四种课程类别背景色区分 */
.module-card.tone-public   { background: #eef2ff; border-color: #c7d2fe; }
.module-card.tone-major    { background: #f5f3ff; border-color: #ddd6fe; }
.module-card.tone-elective { background: #fffbeb; border-color: #fde68a; }
.module-card.tone-general  { background: #ecfdf5; border-color: #a7f3d0; }

.tone-public   .module-title { color: #4338ca; }
.tone-major    .module-title { color: #6d28d9; }
.tone-elective .module-title { color: #b45309; }
.tone-general  .module-title { color: #047857; }

.tone-public   .module-count { color: #4338ca; background: rgba(255, 255, 255, 0.8); }
.tone-major    .module-count { color: #6d28d9; background: rgba(255, 255, 255, 0.8); }
.tone-elective .module-count { color: #b45309; background: rgba(255, 255, 255, 0.8); }
.tone-general  .module-count { color: #047857; background: rgba(255, 255, 255, 0.8); }

.module-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
.module-title { font-size: 16px; font-weight: 700; }
.module-count { font-size: 12px; padding: 3px 10px; border-radius: 999px; }
.module-list { list-style: none; display: flex; flex-direction: column; gap: 8px; }
.module-item { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; background: rgba(255, 255, 255, 0.72); border-radius: var(--radius-sm); font-size: 14px; }
.module-course { font-weight: 600; }
.module-credits { color: var(--text-muted); font-size: 13px; white-space: nowrap; }

@media (max-width: 900px) {
  .modules-grid { grid-template-columns: 1fr; }
}
</style>
