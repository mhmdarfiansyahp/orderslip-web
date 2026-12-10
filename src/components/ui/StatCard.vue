<script setup lang="ts">
defineProps<{ label: string; value: string; note?: string; primary?: boolean; loading?: boolean }>()
</script>

<template>
  <div
    class="rounded-card border p-xl"
    :class="primary ? 'border-primary bg-primary text-on-primary' : 'border-border bg-surface'"
  >
    <p class="text-label" :class="{ 'text-text-secondary': !primary }">{{ label }}</p>
    <div v-if="loading" class="my-sm h-7 w-3/4 animate-pulse rounded-control bg-border" />
    <p v-else class="my-xs text-total-amount font-bold">{{ value }}</p>
    <p class="text-label" :class="{ 'text-text-secondary': !primary }">
      {{ loading ? ' ' : note }}
    </p>
  </div>
</template>
