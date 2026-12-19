import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { routes } from './routes'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: (to, from, saved) => saved ?? (to.path === from.path ? undefined : { top: 0 }),
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (!auth.user)
    return to.name === 'login' ? true : { name: 'login', query: { next: to.fullPath } }
  // Setelah reset password, satu-satunya halaman yang boleh dibuka adalah Ganti password.
  if (auth.mustChangePassword)
    return to.name === 'change-password' ? true : { name: 'change-password' }
  if (to.name === 'login' || to.name === 'home' || to.name === 'change-password')
    return auth.homePath
  if (to.meta.roles && !to.meta.roles.includes(auth.user.role)) return auth.homePath
  return true
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · OrderSlip` : 'OrderSlip'
})

export default router
