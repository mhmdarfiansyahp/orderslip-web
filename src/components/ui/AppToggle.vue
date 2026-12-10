<script setup lang="ts">
import { useId } from 'vue'

defineProps<{ label: string; description?: string }>()
const model = defineModel<boolean>({ required: true })
const id = useId()
</script>

<template>
  <div class="flex items-center justify-between gap-lg">
    <div>
      <p :id="id" class="font-semibold">{{ label }}</p>
      <p v-if="description" class="text-caption text-text-secondary">{{ description }}</p>
    </div>
    <button
      type="button"
      role="switch"
      :aria-checked="model"
      :aria-labelledby="id"
      class="flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-pill px-0.5 transition-colors"
      :class="model ? 'bg-primary' : 'bg-border-strong'"
      @click="model = !model"
    >
      <span
        class="size-6 rounded-pill bg-surface transition-transform"
        :class="{ 'translate-x-5': model }"
      />
    </button>
  </div>
</template>
