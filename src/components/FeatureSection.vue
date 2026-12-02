<script setup>
const features = [
  {
    title: '大众课程推荐',
    desc: '基于评分、口碑与选课热度，聚合全校热门课程榜单，帮你快速锁定好课。',
    icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    color: 'indigo',
    to: '/courses',
  },
  {
    title: '人才培养方案',
    desc: '收录各专业培养方案，必修、选修与学分要求清晰呈现，毕业规划心中有数。',
    icon: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    color: 'emerald',
    to: '/plan',
  },
  {
    title: '个人发展推荐',
    desc: '结合专业、兴趣与学分情况，个性化推荐课程与发展方向，走好每一步。',
    icon: 'M23 6l-9.5 9.5-5-5L1 18M17 6h6v6',
    color: 'rose',
    to: '/development',
  },
]
</script>

<template>
  <section id="features" class="section">
    <div class="container">
      <div class="section-head">
        <span class="section-tag">核心功能</span>
        <h2 class="section-title">一站式解决你的选课难题</h2>
      </div>

      <div class="features-grid">
        <RouterLink v-for="f in features" :key="f.title" :to="f.to" class="card">
          <div class="card-icon" :class="f.color">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path :d="f.icon" />
            </svg>
          </div>
          <h3 class="card-title">{{ f.title }}</h3>
          <p class="card-desc">{{ f.desc }}</p>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.card {
  display: block;
  padding: 32px 28px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
  border-color: transparent;
}

.card-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 14px;
  margin-bottom: 20px;
}

.card-icon svg {
  width: 26px;
  height: 26px;
}

.card-icon.indigo { background: #f3e8ff; color: #7c3aed; }
.card-icon.violet { background: #f3e8ff; color: #7c3aed; }
.card-icon.sky    { background: #f0f9ff; color: #0284c7; }
.card-icon.emerald{ background: #ecfdf5; color: #059669; }
.card-icon.amber  { background: #fef3c7; color: #b7791f; }
.card-icon.rose   { background: #fff1f2; color: #e11d48; }

.card-title {
  font-size: 19px;
  font-weight: 700;
  margin-bottom: 10px;
}

.card-desc {
  font-size: 15px;
  color: var(--text-muted);
  line-height: 1.65;
}

@media (max-width: 960px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>
