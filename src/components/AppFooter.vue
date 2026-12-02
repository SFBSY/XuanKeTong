<script setup>
const year = new Date().getFullYear()

const columns = [
  {
    title: '产品',
    links: [
      { label: '功能特色', to: { path: '/', hash: '#features' } },
      { label: '热门课程', to: '/courses' },
      { label: '培养方案', to: '/plan' },
    ],
  },
  {
    title: '支持',
    links: [
      { label: '帮助中心' },
      { label: '常见问题' },
      { label: '使用指南' },
      { label: '意见反馈' },
    ],
  },
  {
    title: '关于',
    links: [
      { label: '关于我们' },
      { label: '加入我们' },
      { label: '联系我们' },
      { label: '隐私政策' },
    ],
  },
]
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <RouterLink class="brand" to="/">
            <span class="brand-mark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </span>
            <span class="brand-name">选课通</span>
          </RouterLink>
          <p class="brand-desc">
            面向大学生的选课辅助平台，选对每一门课，规划好大学生涯。
          </p>
        </div>

        <div v-for="col in columns" :key="col.title" class="footer-col">
          <h4 class="col-title">{{ col.title }}</h4>
          <template v-for="link in col.links" :key="link.label">
            <RouterLink v-if="link.to" :to="link.to" class="col-link">{{ link.label }}</RouterLink>
            <a v-else href="#" class="col-link">{{ link.label }}</a>
          </template>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© {{ year }} 选课通 · 大学生选课辅助平台</p>
        <p>选对每一门课</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 64px 0 32px;
  background: #f1e9f8;
  border-top: 1px solid var(--border);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.4fr repeat(3, 1fr);
  gap: 40px;
  margin-bottom: 48px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 800;
  margin-bottom: 16px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--gradient);
  color: #fff;
}

.brand-mark svg {
  width: 20px;
  height: 20px;
}

.brand-desc {
  font-size: 14px;
  color: var(--text-muted);
  max-width: 260px;
}

.col-title {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 16px;
}

.footer-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.col-link {
  font-size: 14px;
  color: var(--text-muted);
  transition: color 0.15s ease;
}

.col-link:hover {
  color: var(--primary);
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 24px;
  border-top: 1px solid var(--border);
  font-size: 13px;
  color: var(--text-faint);
}

@media (max-width: 800px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }
}
</style>
