<script setup lang="ts">
import { Inbox } from 'lucide-vue-next'

defineProps<{ title: string; description: string }>()
</script>

<template>
  <div role="status" class="flex flex-col items-center gap-md px-page py-16 text-center">
    <span class="grid size-16 place-items-center rounded-pill bg-primary-soft text-primary">
      <slot name="icon"><Inbox class="size-8" aria-hidden="true" /></slot>
    </span>
    <h2 class="text-section-title font-semibold">{{ title }}</h2>
    <p class="max-w-120 text-body text-text-secondary">{{ description }}</p>
    <div v-if="$slots.default" class="mt-sm flex flex-wrap justify-center gap-md">
      <slot />
    </div>
  </div>
</template>
