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
  <div class="flex flex-col gap-xs max-md:w-full md:w-75">
    <label :for="id" class="text-label text-text-secondary max-md:sr-only">{{ label }}</label>
    <div
      class="flex items-center gap-sm rounded-control border border-border bg-surface px-md focus-within:ring-2 focus-within:ring-primary"
    >
      <Search class="size-5 shrink-0 text-text-secondary" aria-hidden="true" />
      <input
        :id="id"
        ref="input"
        v-model="model"
        type="search"
        :placeholder="placeholder"
        class="h-control w-full min-w-0 outline-none max-lg:h-11 focus-visible:ring-0"
      />
    </div>
  </div>
</template>
