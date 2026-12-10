<script setup lang="ts">
import { useId } from 'vue'

defineProps<{
  label: string
  options: { value: string; label: string }[]
  hideLabel?: boolean
}>()
const model = defineModel<string>({ required: true })
const id = useId()
</script>

<template>
  <div class="flex flex-col gap-xs">
    <label :for="id" class="text-label text-text-secondary" :class="{ 'sr-only': hideLabel }">{{
      label
    }}</label>
    <select
      :id="id"
      v-model="model"
      class="h-control cursor-pointer rounded-control border border-border bg-surface px-md max-lg:h-11"
    >
      <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>
  </div>
</template>
