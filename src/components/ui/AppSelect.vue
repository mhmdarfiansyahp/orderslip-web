<script setup lang="ts">
import { useId, type Component } from 'vue'

defineProps<{
  label: string
  options: { value: string; label: string }[]
  hideLabel?: boolean
  icon?: Component
}>()
const model = defineModel<string>({ required: true })
const id = useId()
</script>

<template>
  <div class="flex flex-col gap-xs">
    <label :for="id" class="text-label text-text-secondary" :class="{ 'sr-only': hideLabel }">{{
      label
    }}</label>
    <div class="relative">
      <component
        :is="icon"
        v-if="icon"
        class="pointer-events-none absolute top-1/2 left-md size-4 -translate-y-1/2"
        aria-hidden="true"
      />
      <select
        :id="id"
        v-model="model"
        class="h-control w-full cursor-pointer rounded-control border border-border bg-surface px-md max-lg:h-11"
        :class="{ 'pl-10': icon }"
      >
        <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
      </select>
    </div>
  </div>
</template>
