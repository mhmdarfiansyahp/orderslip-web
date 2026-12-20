<script setup lang="ts">
defineProps<{
  label: string
  value: string
  note?: string
  primary?: boolean
  loading?: boolean
  /** Angka lebih kecil di HP, untuk kartu dua kolom. */
  compact?: boolean
}>()
</script>

<template>
  <div
    class="rounded-card border p-xl"
    :class="
      primary && !loading ? 'border-primary bg-primary text-on-primary' : 'border-border bg-surface'
    "
    :aria-busy="loading"
  >
    <template v-if="loading">
      <span class="sr-only">Memuat {{ label.toLowerCase() }}…</span>
      <div class="animate-pulse py-xs" aria-hidden="true">
        <div class="h-3 w-2/5 rounded-pill bg-border" />
        <div class="mt-md h-5 w-3/4 rounded-control bg-border" />
        <div class="mt-md h-3 w-1/2 rounded-pill bg-muted" />
      </div>
    </template>
    <template v-else>
      <p class="text-label" :class="{ 'text-text-secondary': !primary }">{{ label }}</p>
      <p
        class="my-xs text-total-amount font-bold"
        :class="{ 'whitespace-nowrap max-xl:text-section-title': compact }"
      >
        {{ value }}
      </p>
      <p class="text-label" :class="{ 'text-text-secondary': !primary }">{{ note }}</p>
    </template>
  </div>
</template>
