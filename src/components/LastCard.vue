<template>
  <section class="cta">
    <div class="container">
      <div class="cta-box">
        <h2 class="cta-title">现在就加入，选课不再踩坑</h2>
        <p class="cta-desc">
          选对每一门课，规划好大学生涯。
        </p>
        <div class="cta-actions">
          <RouterLink to="/register" class="btn btn-light">注册</RouterLink>
          <RouterLink to="/courses" class="btn btn-ghost">浏览课程</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  padding: 0 0 96px;
}

.cta-box {
  position: relative;
  overflow: hidden;
  text-align: center;
  padding: 72px 32px;
  background: var(--gradient);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.cta-box::before,
.cta-box::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
}

.cta-box::before {
  width: 320px;
  height: 320px;
  top: -140px;
  right: -60px;
}

.cta-box::after {
  width: 240px;
  height: 240px;
  bottom: -120px;
  left: -40px;
}

.cta-title {
  position: relative;
  font-size: clamp(26px, 4vw, 36px);
  font-weight: 800;
  color: #fff;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
}

.cta-desc {
  position: relative;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 32px;
}

.cta-actions {
  position: relative;
  display: flex;
  justify-content: center;
  gap: 14px;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 28px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 12px;
  transition: transform 0.15s ease, background 0.15s ease;
}

.btn:active {
  transform: translateY(1px);
}

.btn-light {
  color: var(--primary-700);
  background: var(--surface);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.btn-light:hover {
  transform: translateY(-2px);
}

.btn-ghost {
  color: #fff;
  border: 1.5px solid rgba(255, 255, 255, 0.5);
}

.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.12);
}
</style>
