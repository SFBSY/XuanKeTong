import { ref, computed } from 'vue'
import { mockAccount } from '../data/account.js'

const STORAGE_KEY = 'course-manage:user'

function readStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const currentUser = ref(readStoredUser())

const isLoggedIn = computed(() => !!currentUser.value)

function login(studentId, password) {
  const id = String(studentId ?? '').trim()
  if (id === String(mockAccount.studentId) && password === mockAccount.password) {
    const user = { ...mockAccount }
    currentUser.value = user
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    } catch {
      /* ignore */
    }
    return true
  }
  return false
}

function logout() {
  currentUser.value = null
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* ignore */
  }
}

export { currentUser, isLoggedIn, login, logout }
