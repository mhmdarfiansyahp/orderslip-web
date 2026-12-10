<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Lock, Mail } from 'lucide-vue-next'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppLogo from '@/components/ui/AppLogo.vue'
import { errorMessage, errorStatus } from '@/core/api/api-error'
import { useAuthStore } from '@/stores/auth.store'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')
const disabledAccount = ref(false)
const loading = ref(false)

async function submit() {
  disabledAccount.value = false
  error.value = ''
  if (!email.value.trim() || !password.value) {
    error.value = 'Isi email dan password.'
    return
  }
  loading.value = true
  try {
    await auth.login({ email: email.value.trim(), password: password.value })
    // Hanya path internal, supaya ?next= tidak bisa mengarah ke situs lain.
    const next = String(route.query.next ?? '')
    router.replace(/^\/(?![/\\])/.test(next) ? next : auth.homePath)
  } catch (e) {
    if (errorStatus(e) === 403) disabledAccount.value = true
    else error.value = errorMessage(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="w-full max-w-110">
    <AppLogo />
    <h1 class="mt-main text-page-title font-bold">Masuk</h1>
    <p class="text-body text-text-secondary">Untuk pemilik usaha dan admin OrderSlip.</p>

    <div
      v-if="disabledAccount"
      role="alert"
      class="mt-lg rounded-card border border-danger-border bg-danger-soft p-lg text-danger"
    >
      <p class="font-semibold">Akun Anda dinonaktifkan</p>
      <p>Hubungi admin OrderSlip untuk mengaktifkannya lagi.</p>
    </div>

    <form
      class="mt-main flex flex-col gap-lg rounded-card border border-border bg-surface p-page md:p-main"
      novalidate
      @submit.prevent="submit"
    >
      <AppInput
        v-model="email"
        label="Email"
        type="email"
        :icon="Mail"
        autocomplete="username"
        placeholder="contoh@email.com"
        autofocus
      />
      <AppInput
        v-model="password"
        label="Password"
        type="password"
        :icon="Lock"
        autocomplete="current-password"
        placeholder="Masukkan password"
        :error="error"
      />
      <AppButton type="submit" :loading="loading">Masuk</AppButton>
    </form>
    <p class="mt-main text-center text-body text-text-secondary">
      Belum punya akun? Daftar lewat aplikasi OrderSlip di HP.
    </p>
  </div>
</template>
