<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Lock } from 'lucide-vue-next'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppLogo from '@/components/ui/AppLogo.vue'
import { alertSuccess } from '@/composables/useAlert'
import { errorMessage } from '@/core/api/api-error'
import { useAuthStore } from '@/stores/auth.store'

const auth = useAuthStore()
const router = useRouter()
const password = ref('')
const again = ref('')
const error = ref('')
const againError = ref('')
const loading = ref(false)

async function submit() {
  error.value = againError.value = ''
  if (password.value.length < 8) error.value = 'Password minimal 8 karakter.'
  else if (password.value !== again.value) againError.value = 'Password tidak sama. Ketik ulang.'
  if (error.value || againError.value) return

  loading.value = true
  try {
    await auth.changePassword({ newPassword: password.value })
    await router.replace(auth.homePath)
    alertSuccess('Password diganti')
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    loading.value = false
  }
}

function logout() {
  auth.logout()
  router.replace({ name: 'login' })
}
</script>

<template>
  <div class="w-full max-w-110">
    <AppLogo />
    <h1 class="mt-main text-page-title font-bold">Ganti password</h1>
    <p class="mt-xs text-body text-text-secondary">
      Password Anda masih sementara. Buat yang baru untuk melanjutkan.
    </p>

    <form
      class="mt-main flex flex-col gap-lg rounded-card border border-border bg-surface p-page md:p-main"
      novalidate
      @submit.prevent="submit"
    >
      <AppInput
        v-model="password"
        label="Password baru (wajib)"
        type="password"
        :icon="Lock"
        autocomplete="new-password"
        placeholder="Minimal 8 karakter"
        :error="error"
        autofocus
      />
      <AppInput
        v-model="again"
        label="Ulangi password baru (wajib)"
        type="password"
        :icon="Lock"
        autocomplete="new-password"
        placeholder="Ketik sekali lagi"
        :error="againError"
      />
      <AppButton type="submit" :loading="loading">Simpan password</AppButton>
    </form>
    <p class="mt-main text-center text-body">
      <button type="button" class="min-h-11 cursor-pointer text-primary" @click="logout">
        Keluar dari akun ini
      </button>
    </p>
  </div>
</template>
