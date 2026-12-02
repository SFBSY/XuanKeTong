<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  studentId: '',
  password: '',
})

const errors = reactive({
  studentId: '',
  password: '',
})

function validate() {
  errors.studentId = form.studentId.trim() ? '' : '请输入学号'
  errors.password = form.password.length >= 6 ? '' : '密码至少 6 位'
  return !errors.studentId && !errors.password
}

function handleRegister() {
  if (!validate()) return
  // 无后端，先做前端校验，通过后跳转首页
  router.push('/')
}
</script>

<template>
  <section class="auth">
    <div class="auth-bg" aria-hidden="true"></div>
    <div class="auth-card">
      <RouterLink class="auth-brand" to="/">
        <span class="brand-mark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        </span>
        <span>选课通</span>
      </RouterLink>

      <h1 class="auth-title">创建账号</h1>
      <p class="auth-subtitle">注册后即可开始你的选课规划</p>

      <form @submit.prevent="handleRegister" novalidate>
        <div class="fields-grid">
          <div class="field">
            <label for="studentId">学号</label>
            <input
              id="studentId"
              v-model="form.studentId"
              type="text"
              placeholder="请输入学号"
              @input="errors.studentId = ''"
            />
            <p v-if="errors.studentId" class="field-error">{{ errors.studentId }}</p>
          </div>

          <div class="field">
            <label for="password">密码</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              placeholder="至少 6 位密码"
              autocomplete="new-password"
              @input="errors.password = ''"
            />
            <p v-if="errors.password" class="field-error">{{ errors.password }}</p>
          </div>
        </div>

        <button type="submit" class="auth-submit">注册</button>
      </form>

      <p class="auth-switch">已有账号？<RouterLink to="/login">去登录</RouterLink></p>
    </div>
  </section>
</template>

<style scoped>
.auth {
  position: relative;
  min-height: calc(100vh - 68px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 64px 24px;
  background: var(--gradient-soft);
  overflow: hidden;
}

.auth-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(560px 360px at 12% 0%, rgba(99, 102, 241, 0.1), transparent 60%),
    radial-gradient(640px 460px at 90% 16%, rgba(168, 85, 247, 0.1), transparent 60%);
  pointer-events: none;
}

.auth-card {
  position: relative;
  width: 100%;
  max-width: 400px;
  padding: 40px 36px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.auth-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.01em;
  margin-bottom: 24px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--gradient);
  color: #fff;
}

.brand-mark svg {
  width: 22px;
  height: 22px;
}

.auth-title {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.02em;
  text-align: center;
  margin-bottom: 8px;
}

.auth-subtitle {
  font-size: 14px;
  color: var(--text-muted);
  text-align: center;
  margin-bottom: 28px;
}

.fields-grid {
  display: grid;
  grid-template-columns: 1fr;
}

.field {
  margin-bottom: 18px;
}

.field label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
}

.field input {
  width: 100%;
  padding: 12px 14px;
  font-size: 15px;
  color: var(--text);
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 12px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.field input::placeholder {
  color: var(--text-faint);
}

.field input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.12);
}

.field-error {
  margin-top: 6px;
  font-size: 13px;
  color: #e11d48;
}

.auth-submit {
  width: 100%;
  padding: 13px;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  background: var(--gradient);
  border-radius: 12px;
  box-shadow: var(--shadow-md);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  margin-top: 4px;
}

.auth-submit:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-1px);
}

.auth-submit:active {
  transform: translateY(1px);
}

.auth-switch {
  margin-top: 22px;
  text-align: center;
  font-size: 14px;
  color: var(--text-muted);
}

.auth-switch a {
  color: var(--primary);
  font-weight: 600;
}

.auth-switch a:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .auth-card {
    padding: 32px 24px;
  }

  .fields-grid {
    grid-template-columns: 1fr;
    column-gap: 0;
  }
}
</style>
