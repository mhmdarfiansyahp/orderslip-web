<script setup lang="ts">
defineProps<{ label: string; tabs: { value: string; label: string; count?: number | string }[] }>()
const model = defineModel<string>({ required: true })
</script>

<!-- Di bawah md tampil sebagai chip (StatusChip), di atasnya sebagai tab. -->
<template>
  <div
    role="group"
    :aria-label="label"
    class="flex max-w-full gap-sm overflow-x-auto p-0.5 lg:gap-xs lg:rounded-control lg:border lg:border-border lg:bg-background lg:p-xs"
  >
    <button
      v-for="tab in tabs"
      :key="tab.value"
      type="button"
      :aria-pressed="model === tab.value"
      class="inline-flex h-11 shrink-0 cursor-pointer items-center gap-sm rounded-pill border px-lg lg:h-8 lg:rounded-control lg:border-transparent"
      :class="
        model === tab.value
          ? 'border-primary bg-primary-soft font-semibold text-primary lg:bg-surface lg:text-text'
          : 'border-border bg-surface text-text-secondary lg:bg-transparent'
      "
      @click="model = tab.value"
    >
      {{ tab.label }}
      <span
        v-if="tab.count !== undefined"
        class="text-caption"
        :class="{ 'text-primary': model === tab.value }"
      >
        {{ tab.count }}
      </span>
    </button>
  </div>
</template>
