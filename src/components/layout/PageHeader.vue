<script setup lang="ts">
// Di bawah lg: subtitleMore disembunyikan, subtitleShort menggantikan subtitle.
defineProps<{
  title: string
  subtitle?: string
  subtitleMore?: string
  subtitleShort?: string
  /** Di bawah lg tombol tetap di kanan judul walau subjudulnya panjang. */
  inline?: boolean
  actionsClass?: string
}>()
</script>

<template>
  <header
    class="mb-page flex flex-wrap items-center justify-between gap-lg"
    :class="{ 'max-lg:flex-nowrap max-lg:items-start': inline }"
  >
    <div class="flex items-center gap-lg">
      <slot name="avatar" />
      <div>
        <div class="flex flex-wrap items-center gap-md">
          <h1 class="text-page-title font-bold">{{ title }}</h1>
          <slot name="badge" />
        </div>
        <p v-if="subtitle" class="text-body text-text-secondary">
          <span :class="{ 'max-lg:hidden': subtitleShort }">{{ subtitle }}</span>
          <span v-if="subtitleShort" class="lg:hidden">{{ subtitleShort }}</span>
          <span v-if="subtitleMore" class="max-lg:hidden">{{ ` ${subtitleMore}` }}</span>
        </p>
      </div>
    </div>
    <div v-if="$slots.default" class="flex flex-wrap gap-md" :class="actionsClass">
      <slot />
    </div>
  </header>
</template>
