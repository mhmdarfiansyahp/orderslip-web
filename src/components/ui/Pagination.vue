<script setup lang="ts">
import { computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

defineOptions({ name: 'AppPagination' })
const props = defineProps<{
  page: number
  pageSize: number
  total: number
  noun: string
  loading?: boolean
}>()
defineEmits<{ change: [page: number] }>()

const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))
/** Maksimal 5 nomor halaman di sekitar halaman aktif. */
const pages = computed(() => {
  const start = Math.max(1, Math.min(props.page - 2, totalPages.value - 4))
  return Array.from({ length: Math.min(5, totalPages.value) }, (_, i) => start + i)
})
const from = computed(() => (props.total ? (props.page - 1) * props.pageSize + 1 : 0))
const to = computed(() => Math.min(props.page * props.pageSize, props.total))
const button =
  'grid size-11 lg:size-10 cursor-pointer place-items-center rounded-control border border-border bg-surface font-semibold disabled:cursor-not-allowed disabled:opacity-40'
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-md">
    <p aria-live="polite" class="text-body-small">
      {{ loading ? `Memuat ${noun}…` : `Menampilkan ${from}–${to} dari ${total} ${noun}` }}
    </p>
    <nav
      aria-label="Halaman"
      class="flex gap-sm"
      :class="{ 'pointer-events-none opacity-50': loading }"
    >
      <button
        type="button"
        :class="button"
        :disabled="page <= 1"
        aria-label="Halaman sebelumnya"
        @click="$emit('change', page - 1)"
      >
        <ChevronLeft class="size-5" aria-hidden="true" />
      </button>
      <button
        v-for="p in pages"
        :key="p"
        type="button"
        :class="[button, p === page && '!border-primary !bg-primary text-on-primary']"
        :aria-current="p === page ? 'page' : undefined"
        @click="$emit('change', p)"
      >
        {{ p }}
      </button>
      <button
        type="button"
        :class="button"
        :disabled="page >= totalPages"
        aria-label="Halaman berikutnya"
        @click="$emit('change', page + 1)"
      >
        <ChevronRight class="size-5" aria-hidden="true" />
      </button>
    </nav>
  </div>
</template>
