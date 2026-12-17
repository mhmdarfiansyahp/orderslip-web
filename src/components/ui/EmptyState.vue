<script setup lang="ts">
import type { Component } from 'vue'
import { Inbox } from 'lucide-vue-next'

defineProps<{ title: string; description: string; icon?: Component }>()
</script>

<template>
  <div role="status" class="flex flex-col items-center gap-md px-page pt-18 pb-20 text-center">
    <span class="grid size-16 place-items-center rounded-2xl bg-primary-soft text-primary">
      <component :is="icon ?? Inbox" class="size-6" aria-hidden="true" />
    </span>
    <h2 class="text-section-title font-semibold">{{ title }}</h2>
    <p class="max-w-110 text-body text-text-secondary">{{ description }}</p>
    <div v-if="$slots.default" class="mt-md flex flex-col items-center gap-md">
      <slot />
    </div>
  </div>
</template>
