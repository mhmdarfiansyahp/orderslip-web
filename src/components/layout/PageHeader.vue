<script setup lang="ts">
defineProps<{ title: string; subtitle?: string }>()
</script>

<template>
  <header class="mb-page flex flex-wrap items-center justify-between gap-lg">
    <div>
      <div class="flex flex-wrap items-center gap-md">
        <h1 class="text-page-title font-bold">{{ title }}</h1>
        <slot name="badge" />
      </div>
      <p v-if="subtitle" class="text-body text-text-secondary">{{ subtitle }}</p>
    </div>
    <div v-if="$slots.default" class="flex flex-wrap gap-md"><slot /></div>
  </header>
</template>
