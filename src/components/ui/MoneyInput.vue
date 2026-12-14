<script setup lang="ts">
import { useId } from 'vue'
import { formatNumber } from '@/core/utils/format'

defineProps<{ label: string; hint?: string }>()
/** Rupiah bulat; 0 tampil kosong. */
const model = defineModel<number>({ required: true })
const id = useId()

function onInput(event: Event) {
  const input = event.target as HTMLInputElement
  model.value = Number(input.value.replace(/\D/g, '').slice(0, 12))
  input.value = model.value ? formatNumber(model.value) : ''
}
</script>

<template>
  <div class="flex flex-col gap-xs">
    <label :for="id" class="text-label text-text-secondary">{{ label }}</label>
    <div
      class="flex overflow-hidden rounded-control border border-border bg-surface focus-within:border-primary focus-within:inset-ring focus-within:inset-ring-primary focus-within:ring-4 focus-within:ring-primary/20"
    >
      <span
        class="grid place-items-center border-r border-border bg-background px-md font-semibold text-text-secondary"
        aria-hidden="true"
        >Rp</span
      >
      <input
        :id="id"
        :value="model ? formatNumber(model) : ''"
        inputmode="numeric"
        class="h-control w-full px-md outline-none max-lg:h-11 focus-visible:ring-0 focus-visible:ring-offset-0"
        :aria-describedby="hint ? `${id}-help` : undefined"
        @input="onInput"
      />
    </div>
    <p v-if="hint" :id="`${id}-help`" class="text-caption text-text-secondary">{{ hint }}</p>
  </div>
</template>
