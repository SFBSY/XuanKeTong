<script setup>
import Danmaku from './Danmaku.vue'
</script>

<template>
  <section id="home" class="hero">
    <div class="hero-bg" aria-hidden="true"></div>
    <Danmaku />
    <div class="hero-inner">
      <div class="hero-copy">
        <span class="hero-badge">
          <span class="dot"></span>
          助力每一位大学生选好每一门课
        </span>
        <h1 class="hero-title">选对每一门课<br /><span class="grad">规划好大学生涯</span></h1>
        <div class="hero-actions">
          <RouterLink to="/courses" class="btn btn-primary btn-lg">开始选课</RouterLink>
          <RouterLink :to="{ path: '/', hash: '#features' }" class="btn btn-outline btn-lg">
            了解功能
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </RouterLink>
        </div>
        <div class="hero-note">
          选课通是面向大学生的选课辅助平台，聚合课程评价、人才培养方案与热门推荐，
        </div>
        <div class="hero-note">
          帮你选对每一门课，从容规划从入学到毕业的每一步。
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0 280px;
  overflow: hidden;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(600px 400px at 12% -10%, rgba(139, 92, 246, 0.14), transparent 60%),
    radial-gradient(700px 500px at 95% 10%, rgba(168, 85, 247, 0.12), transparent 60%);
  pointer-events: none;
}

.hero-inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 56px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.hero-copy {
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  font-size: 13px;
  font-weight: 600;
  color: var(--primary-700);
  background: var(--primary-soft);
  border: 1px solid #e3d9f7;
  border-radius: 999px;
  margin-bottom: 24px;
}

.hero-badge .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--primary);
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.18);
}

.hero-title {
  font-size: clamp(38px, 5.6vw, 60px);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.12;
  margin-bottom: 24px;
}

.hero-title .grad {
  background: var(--gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 600;
  border-radius: 12px;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}

.btn:active {
  transform: translateY(1px);
}

.btn-lg {
  padding: 14px 28px;
  font-size: 16px;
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

.btn-outline {
  color: var(--text);
  border: 1.5px solid var(--border);
  background: var(--surface);
}

.btn-outline:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.btn-outline svg {
  width: 18px;
  height: 18px;
}

.hero-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
  color: var(--text-faint);
}

@media (max-width: 960px) {
  .hero {
    min-height: auto;
    padding: 64px 0 240px;
  }

  .hero-inner {
    flex-direction: column;
    gap: 40px;
  }

  .hero-copy {
    max-width: 100%;
    text-align: center;
  }

  .hero-actions,
  .hero-note {
    justify-content: center;
  }
}
</style>
