import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { clearSession, loadSession, saveSession } from '@/core/auth/token-storage'
import { changePassword as apiChangePassword, login as apiLogin } from '@/services/auth.service'
import type { ChangePasswordRequest, LoginRequest } from '@/types/auth'

export const useAuthStore = defineStore('auth', () => {
  const session = ref(loadSession())
  const user = computed(() => session.value?.user ?? null)
  const mustChangePassword = computed(() => !!user.value?.mustChangePassword)
  const homePath = computed(() =>
    user.value?.role === 'SuperAdmin' ? '/admin/businesses' : '/dashboard',
  )

  async function login(request: LoginRequest) {
    const { token, user } = await apiLogin(request)
    saveSession({ token, user })
    session.value = loadSession()
  }

  async function changePassword(request: ChangePasswordRequest) {
    // Token lama berhenti berlaku setelah password berubah; API membalas token baru.
    const { token, user } = await apiChangePassword(request)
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

  return { user, homePath, mustChangePassword, login, changePassword, logout, setBusinessName }
})
