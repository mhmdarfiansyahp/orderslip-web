<script setup lang="ts">
import { useId, type Component } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

defineProps<{
  label: string
  options: { value: string; label: string }[]
  hideLabel?: boolean
  icon?: Component
  /** Tampilan filter di desain: chevron sendiri, dan daftar pilihan bergaya bila browser mendukung. */
  picker?: boolean
}>()
const model = defineModel<string>({ required: true })
const id = useId()
</script>

<template>
  <div class="flex flex-col" :class="picker ? 'gap-sm' : 'gap-xs'">
    <label
      :for="id"
      class="text-label text-text-secondary"
      :class="{ 'sr-only': hideLabel, 'max-lg:sr-only': picker }"
      >{{ label }}</label
    >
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
        :class="{ 'pl-10': icon, 'app-picker appearance-none pr-10 font-semibold': picker }"
      >
        <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
      </select>
      <ChevronDown
        v-if="picker"
        class="pointer-events-none absolute top-1/2 right-md size-4 -translate-y-1/2"
        aria-hidden="true"
      />
    </div>
  </div>
</template>
