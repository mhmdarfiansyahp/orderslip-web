<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue'

const section = 'flex flex-col gap-lg border-b border-border p-page'
const block = 'animate-pulse rounded-control bg-muted'
const bar = 'h-3 animate-pulse rounded-pill bg-border'
</script>

<!-- Susunan sama dengan BusinessProfilePage; judul dan label tetap, isiannya kotak abu. -->
<template>
  <div class="flex flex-col gap-page lg:hidden" aria-busy="true" aria-label="Memuat profil usaha">
    <div
      v-for="n in 2"
      :key="n"
      class="flex flex-col gap-md rounded-card border border-border bg-surface p-page"
    >
      <div :class="bar" class="w-24" />
      <div :class="bar" class="w-3/5" />
      <div :class="bar" class="w-16" />
      <div :class="block" class="h-control" />
      <template v-if="n === 1">
        <div :class="bar" class="w-16" />
        <div :class="block" class="h-20" />
      </template>
    </div>
  </div>
  <div
    class="grid items-start gap-page max-lg:hidden xl:grid-cols-[1fr_440px]"
    aria-busy="true"
    aria-label="Memuat profil usaha"
  >
    <div class="overflow-hidden rounded-card border border-border bg-surface">
      <div :class="section">
        <div>
          <h2 class="text-section-title font-semibold">Kop nota</h2>
          <p class="text-label text-text-secondary">Tampil di kiri atas nota.</p>
        </div>
        <div>
          <p class="mb-xs text-label text-text-secondary">Logo usaha (opsional)</p>
          <div class="flex items-center gap-lg">
            <div :class="block" class="size-16" />
            <div :class="block" class="h-control w-32 max-lg:h-11" />
          </div>
        </div>
        <div class="flex flex-col gap-xs">
          <p class="text-label text-text-secondary">Nama usaha (wajib)</p>
          <div :class="block" class="h-control max-lg:h-11" />
        </div>
        <div class="flex flex-col gap-xs">
          <p class="text-label text-text-secondary">Alamat usaha (wajib)</p>
          <div :class="block" class="h-20" />
          <p class="text-caption text-text-secondary">
            Boleh 2 baris. Tekan Enter untuk baris baru.
          </p>
        </div>
      </div>
      <div :class="section">
        <div>
          <h2 class="text-section-title font-semibold">Nomor nota</h2>
          <p class="text-label text-text-secondary">
            Nomor dibuat otomatis berurutan di aplikasi HP.
          </p>
        </div>
        <div class="flex items-end gap-md">
          <div class="flex flex-col gap-xs">
            <p class="text-label text-text-secondary">Prefix (wajib)</p>
            <div :class="block" class="h-control w-40 max-lg:h-11" />
          </div>
          <p
            class="flex h-control items-center rounded-control border border-border bg-background px-md max-lg:h-11"
          >
            <span class="text-text-secondary">Nota berikutnya:&nbsp;</span>…
          </p>
        </div>
        <p class="text-caption text-text-secondary">
          2–5 huruf kapital atau angka. Nota lama tetap memakai nomor lamanya.
        </p>
      </div>
      <div :class="section">
        <div>
          <h2 class="text-section-title font-semibold">Penutup nota</h2>
          <p class="text-label text-text-secondary">
            Tampil di bagian bawah nota, di atas jam cetak.
          </p>
        </div>
        <div class="flex flex-col gap-xs">
          <p class="text-label text-text-secondary">Teks penutup (opsional)</p>
          <div :class="block" class="h-control max-lg:h-11" />
          <p class="text-caption text-text-secondary">
            Contoh: “Terima kasih, sampai jumpa besok”. Maks 60 karakter.
          </p>
        </div>
      </div>
      <div
        class="flex flex-wrap items-center justify-between gap-md bg-surface p-page max-lg:flex-col max-lg:items-stretch"
      >
        <p class="text-text-secondary max-lg:order-last">Memuat profil usaha…</p>
        <div class="flex flex-wrap gap-md max-lg:grid max-lg:grid-cols-2 max-lg:gap-sm">
          <AppButton variant="outline" disabled>Batalkan perubahan</AppButton>
          <AppButton disabled>Simpan perubahan</AppButton>
        </div>
      </div>
    </div>
    <aside class="rounded-card border border-border bg-surface p-page">
      <h2 class="text-section-title font-semibold">Pratinjau kop nota</h2>
      <p class="mb-lg text-label text-text-secondary">Berubah langsung saat Anda mengetik.</p>
      <div class="flex flex-col gap-md border border-primary-border bg-white p-lg">
        <div class="flex justify-between gap-md border-b border-border pb-md">
          <div class="flex flex-col gap-sm">
            <div :class="bar" class="h-3 w-32" />
            <div :class="bar" class="w-40" />
          </div>
          <div class="flex flex-col items-end gap-sm">
            <div :class="bar" class="w-28" />
            <div :class="bar" class="w-16" />
            <div :class="bar" class="w-24" />
          </div>
        </div>
        <div :class="bar" class="h-2 w-full" />
        <div :class="bar" class="h-2 w-full" />
        <div :class="bar" class="h-2 w-2/3" />
        <div class="mt-md flex flex-col items-center gap-sm border-t border-border pt-md">
          <div :class="bar" class="w-28" />
          <div :class="bar" class="w-20" />
        </div>
      </div>
      <p class="mt-lg text-label text-text-secondary">
        Pratinjau memakai contoh penerima dan tanggal. Perubahan berlaku untuk nota baru setelah
        disimpan.
      </p>
    </aside>
  </div>
</template>
