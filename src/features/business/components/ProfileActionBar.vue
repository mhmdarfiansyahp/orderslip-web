<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue'
import { clock, longDate } from '@/core/utils/format'

defineProps<{ changes: number; saving: boolean; savedAt: string }>()
defineEmits<{ reset: [] }>()
</script>

<template>
  <div
    class="flex flex-wrap items-center justify-between gap-md bg-surface p-page max-lg:flex-col max-lg:items-stretch"
  >
    <p
      class="flex items-center gap-sm max-lg:order-last"
      :class="changes ? 'font-semibold text-warning-text' : 'text-text-secondary'"
      aria-live="polite"
    >
      <span v-if="changes" class="size-2 shrink-0 rounded-pill bg-warning" aria-hidden="true" />
      {{
        changes
          ? `${changes} perubahan belum disimpan`
          : savedAt
            ? `Tersimpan ${longDate(savedAt)}, ${clock(savedAt)}`
            : 'Tidak ada perubahan.'
      }}
    </p>
    <div class="flex flex-wrap gap-md max-lg:grid max-lg:grid-cols-2 max-lg:gap-sm">
      <AppButton
        variant="outline"
        class="max-lg:h-auto max-lg:min-h-11 max-lg:px-xs max-lg:whitespace-normal"
        :disabled="!changes || saving"
        @click="$emit('reset')"
        >Batalkan perubahan</AppButton
      >
      <AppButton
        type="submit"
        class="max-lg:order-first max-lg:h-auto max-lg:min-h-11 max-lg:px-xs max-lg:whitespace-normal"
        :disabled="!changes"
        :loading="saving"
        >Simpan perubahan</AppButton
      >
    </div>
  </div>
</template>
