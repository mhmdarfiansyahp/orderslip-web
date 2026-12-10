<script setup lang="ts">
defineProps<{ label: string; tone: 'success' | 'warning' | 'neutral' | 'info' }>()

const tones = {
  success: 'border-success-border bg-success-soft text-success-text',
  warning: 'border-warning-border bg-warning-soft text-warning-text',
  neutral: 'border-border bg-muted text-text-secondary',
  info: 'border-primary-border bg-primary-soft text-primary-dark',
}
</script>

<template>
  <span
    class="inline-block rounded-pill border px-md py-0.5 text-caption font-semibold whitespace-nowrap"
    :class="tones[tone]"
    >{{ label }}</span
  >
</template>
