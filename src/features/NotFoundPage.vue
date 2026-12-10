<script setup lang="ts">
import { useRouter } from 'vue-router'
import AppButton from '@/components/ui/AppButton.vue'
import AppLogo from '@/components/ui/AppLogo.vue'
import { useAuthStore } from '@/stores/auth.store'

const auth = useAuthStore()
const router = useRouter()
</script>

<template>
  <div class="flex min-h-dvh flex-col p-page">
    <AppLogo />
    <main class="flex flex-1 flex-col items-center justify-center gap-lg text-center">
      <p class="text-[64px] leading-none font-bold text-primary">404</p>
      <h1 class="text-page-title font-bold">Halaman tidak ditemukan</h1>
      <p class="max-w-120 text-tile-title text-text-secondary">
        Alamat yang Anda buka tidak ada atau sudah dipindah. Kalau Anda membuka tautan nota lama,
        notanya mungkin sudah dihapus.
      </p>
      <div class="mt-page flex gap-md">
        <AppButton variant="outline" @click="router.back()">Kembali</AppButton>
        <AppButton :to="auth.homePath">
          {{ auth.user?.role === 'SuperAdmin' ? 'Ke Daftar Usaha' : 'Ke Ringkasan' }}
        </AppButton>
      </div>
    </main>
  </div>
</template>
