<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../stores/auth.js'

const router = useRouter()

const form = reactive({
  account: '',
  password: '',
  remember: false,
})

const errors = reactive({
  account: '',
  password: '',
})

const loginError = ref('')

function validate() {
  errors.account = form.account.trim() ? '' : '请输入学号或邮箱'
  errors.password = form.password ? '' : '请输入密码'
  return !errors.account && !errors.password
}

function handleLogin() {
  if (!validate()) return
  // 无后端，使用写死的演示账号（学号 1 / 密码 1）校验
  if (login(form.account, form.password)) {
    router.push('/')
  } else {
    loginError.value = '学号或密码错误'
  }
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

      <h1 class="auth-title">欢迎回来</h1>
      <p class="auth-subtitle">登录你的账号，继续选课之旅</p>

      <div class="demo-hint">
        演示账号：学号 <strong>1</strong>，密码 <strong>1</strong>
      </div>

      <form @submit.prevent="handleLogin" novalidate>
        <div class="field">
          <label for="account">学号 / 邮箱</label>
          <input
            id="account"
            v-model="form.account"
            type="text"
            placeholder="请输入学号或邮箱"
            autocomplete="username"
            @input="errors.account = ''; loginError = ''"
          />
          <p v-if="errors.account" class="field-error">{{ errors.account }}</p>
        </div>

        <div class="field">
          <label for="password">密码</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            autocomplete="current-password"
            @input="errors.password = ''; loginError = ''"
          />
          <p v-if="errors.password" class="field-error">{{ errors.password }}</p>
        </div>

        <div class="field-row">
          <label class="checkbox">
            <input v-model="form.remember" type="checkbox" />
            <span>记住我</span>
          </label>
          <a href="#" class="forgot">忘记密码？</a>
        </div>

        <button type="submit" class="auth-submit">登录</button>
        <p v-if="loginError" class="login-error">{{ loginError }}</p>
      </form>

      <p class="auth-switch">还没有账号？<RouterLink to="/register">立即注册</RouterLink></p>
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
    radial-gradient(460px 260px at 12% 0%, rgba(99, 102, 241, 0.1), transparent 60%),
    radial-gradient(540px 360px at 90% 16%, rgba(168, 85, 247, 0.1), transparent 60%);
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
  margin-bottom: 28px;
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

.demo-hint {
  margin: -12px 0 22px;
  padding: 10px 14px;
  font-size: 13px;
  color: var(--primary-700);
  background: var(--primary-soft);
  border: 1px solid #d9c6f4;
  border-radius: 10px;
  text-align: center;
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

.login-error {
  margin-top: 12px;
  font-size: 13px;
  color: #e11d48;
  text-align: center;
}

.field-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 22px;
}

.checkbox {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--text-muted);
  cursor: pointer;
}

.checkbox input {
  width: 16px;
  height: 16px;
  accent-color: var(--primary);
}

.forgot {
  font-size: 14px;
  color: var(--primary);
  font-weight: 600;
}

.forgot:hover {
  text-decoration: underline;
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

@media (max-width: 480px) {
  .auth-card {
    padding: 32px 24px;
  }
}
</style>
