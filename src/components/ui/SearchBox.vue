<script setup lang="ts">
import { useId, useTemplateRef } from 'vue'
import { Search } from 'lucide-vue-next'

defineProps<{ label: string; placeholder: string }>()
const model = defineModel<string>({ required: true })
const id = useId()
const input = useTemplateRef('input')
defineExpose({ focus: () => input.value?.focus() })
</script>

<template>
  <div class="flex flex-col gap-sm max-lg:w-full lg:w-75">
    <label :for="id" class="text-label text-text-secondary max-lg:sr-only">{{ label }}</label>
    <div
      class="flex h-control max-lg:h-11 items-center gap-sm rounded-control border border-border bg-surface px-md focus-within:border-primary focus-within:inset-ring focus-within:inset-ring-primary focus-within:ring-4 focus-within:ring-primary/20"
    >
      <Search class="size-5 shrink-0 text-text-secondary" aria-hidden="true" />
      <input
        :id="id"
        ref="input"
        v-model="model"
        type="search"
        :placeholder="placeholder"
        class="h-full w-full min-w-0 outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
      />
    </div>
  </div>
</template>
