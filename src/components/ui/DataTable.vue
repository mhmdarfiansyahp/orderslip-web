<script setup lang="ts">
import EmptyState from './EmptyState.vue'
import AppButton from './AppButton.vue'

defineProps<{
  caption: string
  loading: boolean
  /** Skeleton hanya setelah 300 ms. */
  skeleton: boolean
  error?: string
  empty: boolean
  rows?: number
}>()
defineEmits<{ retry: [] }>()
</script>

<!--
  Kartu daftar. Slot: filters, head (<tr>), default (<tr> baris), skeleton (<tr> saat memuat), empty, footer.
  Di bawah md kepala tabel disembunyikan dan tiap <tr> disusun sebagai kartu oleh komponen barisnya.
-->
<template>
  <section class="rounded-card border-border lg:border lg:bg-surface">
    <div
      v-if="$slots.filters"
      class="flex flex-wrap items-end justify-between gap-md pb-lg lg:px-page lg:pt-lg"
    >
      <slot name="filters" />
    </div>
    <p class="sr-only" aria-live="polite">
      {{ loading ? `Memuat ${caption.toLowerCase()}…` : '' }}
    </p>

    <EmptyState v-if="error && !loading" title="Gagal memuat" :description="error">
      <AppButton @click="$emit('retry')">Coba lagi</AppButton>
    </EmptyState>
    <slot v-else-if="empty && !loading" name="empty" />
    <div v-else class="lg:overflow-x-auto">
      <table
        class="w-full border-collapse text-body max-lg:block lg:max-xl:[&_td]:px-sm lg:max-xl:[&_th]:px-sm"
        :aria-busy="loading"
      >
        <caption class="sr-only">
          {{
            caption
          }}
        </caption>
        <thead
          class="border-y border-border bg-background text-label text-text-secondary max-lg:sr-only"
        >
          <slot name="head" />
        </thead>
        <tbody class="max-lg:grid max-lg:grid-cols-1 max-lg:gap-md md:max-lg:grid-cols-2">
          <template v-if="skeleton">
            <template v-for="i in rows ?? 8" :key="i">
              <slot name="skeleton">
                <tr class="h-row border-b border-border max-lg:block">
                  <td colspan="9" class="px-page max-lg:block max-lg:p-0">
                    <div class="h-4 animate-pulse rounded-control bg-border max-lg:h-24" />
                  </td>
                </tr>
              </slot>
            </template>
          </template>
          <slot v-else />
        </tbody>
      </table>
    </div>

    <div
      v-if="$slots.footer && !error && (!empty || skeleton)"
      class="px-page py-lg text-text-secondary max-lg:px-0"
    >
      <slot name="footer" />
    </div>
  </section>
</template>
