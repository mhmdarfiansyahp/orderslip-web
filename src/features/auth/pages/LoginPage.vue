<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CircleAlert, Lock, Mail } from 'lucide-vue-next'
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
    const status = errorStatus(e)
    if (status === 403) disabledAccount.value = true
    else if (status === 401)
      error.value = 'Email atau password salah. Periksa lagi, lalu coba masuk.'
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
    <p class="mt-xs text-body text-text-secondary">Untuk pemilik usaha dan admin OrderSlip.</p>

    <form
      class="mt-main flex flex-col gap-lg rounded-card border border-border bg-surface p-page md:p-main"
      novalidate
      @submit.prevent="submit"
    >
      <div
        v-if="disabledAccount"
        role="alert"
        class="flex gap-md rounded-control border border-danger-border bg-danger-soft p-md text-danger-text"
      >
        <CircleAlert class="size-5 shrink-0 fill-danger stroke-white" aria-hidden="true" />
        <div>
          <p class="font-semibold">Akun Anda dinonaktifkan</p>
          <p class="text-label">Hubungi admin OrderSlip untuk mengaktifkan kembali akun ini.</p>
        </div>
      </div>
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
      Belum punya akun? Daftar lewat aplikasi OrderSlip di HP.<br />
      Lupa password? Hubungi admin OrderSlip.
    </p>
  </div>
</template>
