import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { clearSession, loadSession, saveSession } from '@/core/auth/token-storage'
import { login as apiLogin } from '@/services/auth.service'
import type { LoginRequest } from '@/types/auth'

export const useAuthStore = defineStore('auth', () => {
  const session = ref(loadSession())
  const user = computed(() => session.value?.user ?? null)
  const homePath = computed(() =>
    user.value?.role === 'SuperAdmin' ? '/admin/businesses' : '/dashboard',
  )

  async function login(request: LoginRequest) {
    const { token, user } = await apiLogin(request)
    saveSession({ token, user })
    session.value = loadSession()
  }

  function logout() {
    clearSession()
    session.value = null
  }

  function setBusinessName(businessName: string) {
    if (!session.value) return
    session.value = { ...session.value, user: { ...session.value.user, businessName } }
    saveSession(session.value)
  }

  return { user, homePath, login, logout, setBusinessName }
})
