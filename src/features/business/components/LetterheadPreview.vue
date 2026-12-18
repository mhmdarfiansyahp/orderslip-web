<script setup lang="ts">
import { initials, longDate, stamp } from '@/core/utils/format'

defineProps<{
  name: string
  address: string
  footer: string
  nextNumber: string
  logoUrl: string
}>()
const today = new Date().toISOString()
</script>

<template>
  <h2 class="text-section-title font-semibold">Pratinjau kop nota</h2>
  <p class="mb-lg text-label text-text-secondary">Berubah langsung saat Anda mengetik.</p>
  <div class="border border-primary-border bg-white p-lg text-caption text-black">
    <div class="flex justify-between gap-md border-b border-black pb-md">
      <div class="flex min-w-0 gap-sm">
        <img
          v-if="logoUrl"
          :src="logoUrl"
          alt="Logo usaha"
          class="size-9 shrink-0 object-contain"
        />
        <span
          v-else
          class="grid size-9 shrink-0 place-items-center rounded-control bg-primary-soft font-semibold text-primary-dark"
          aria-hidden="true"
          >{{ initials(name) }}</span
        >
        <div class="min-w-0 break-words">
          <p class="text-body-small font-bold">{{ name || 'Nama usaha' }}</p>
          <p class="whitespace-pre-line">{{ address }}</p>
        </div>
      </div>
      <div class="shrink-0 text-right">
        <p>Tanggal: {{ longDate(today) }}</p>
        <p>No: {{ nextNumber }}</p>
        <p>Kepada Yth.</p>
        <p class="font-bold">Toko Daging Berkah</p>
      </div>
    </div>
    <div class="my-lg flex flex-col gap-sm" aria-hidden="true">
      <div class="h-2 bg-border" />
      <div class="h-2 bg-border" />
      <div class="h-2 w-2/3 bg-border" />
      <p class="text-center text-text-muted">… daftar barang …</p>
    </div>
    <div class="border-t-2 border-black pt-lg text-center">
      <p v-if="footer" class="font-bold">{{ footer }}</p>
      <p>{{ stamp(today) }}</p>
      <p>Dibuat dengan OrderSlip</p>
    </div>
  </div>
  <p class="mt-lg text-label text-text-secondary">
    Pratinjau memakai contoh penerima dan tanggal. Perubahan berlaku untuk nota baru setelah
    disimpan.
  </p>
</template>
