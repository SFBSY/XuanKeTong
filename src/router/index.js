import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },

  // 六大功能独立页面
  { path: '/courses', name: 'courses', component: () => import('../views/CoursesView.vue') },
  { path: '/reviews/:courseId?', name: 'reviews', component: () => import('../views/ReviewsView.vue') },
  { path: '/plan', name: 'plan', component: () => import('../views/PlanView.vue') },
  { path: '/development', name: 'development', component: () => import('../views/DevelopmentView.vue') },

  // 账户
  { path: '/register', name: 'register', component: () => import('../views/RegisterView.vue') },
  { path: '/login', name: 'login', component: () => import('../views/LoginView.vue') },

  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

export default router
