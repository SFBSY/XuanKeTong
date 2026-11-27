<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '页面建设中，敬请期待。' },
})
</script>

<template>
  <section class="page-placeholder">
    <div class="container">
      <div class="placeholder-box">
        <span class="placeholder-tag">功能建设中</span>
        <h1 class="placeholder-title">{{ title }}</h1>
        <p class="placeholder-desc">{{ description }}</p>
        <RouterLink to="/" class="btn btn-primary">返回首页</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-placeholder {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 120px 0;
  background:
    radial-gradient(880px 540px at 100% 10%, rgba(99, 102, 241, 0.20), transparent 62%),
    radial-gradient(760px 480px at 0% 62%, rgba(168, 85, 247, 0.16), transparent 62%),
    linear-gradient(180deg, #eef2ff 0%, #f5f3ff 32%, var(--bg) 100%);
}

.placeholder-box {
  max-width: 520px;
  margin: 0 auto;
  text-align: center;
}

.placeholder-tag {
  display: inline-block;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  color: var(--primary);
  background: var(--primary-soft);
  border-radius: 999px;
  margin-bottom: 16px;
}

.placeholder-title {
  font-size: clamp(30px, 4vw, 42px);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
}

.placeholder-desc {
  font-size: 16px;
  color: var(--text-muted);
  margin-bottom: 32px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 28px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 12px;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.btn:active {
  transform: translateY(1px);
}

.btn-primary {
  color: #fff;
  background: var(--gradient);
  box-shadow: var(--shadow-md);
}

.btn-primary:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-1px);
}
</style>
