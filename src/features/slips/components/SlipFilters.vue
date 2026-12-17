<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { Calendar } from 'lucide-vue-next'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppTabs from '@/components/ui/AppTabs.vue'
import SearchBox from '@/components/ui/SearchBox.vue'
import { monthName, recentMonths } from '@/core/utils/format'

const props = defineProps<{
  counts?: { all: number; unpaid: number; paid: number }
  loading?: boolean
}>()
const status = defineModel<string>('status', { required: true })
const month = defineModel<string>('month', { required: true })
const search = defineModel<string>('search', { required: true })

const tabs = computed(() => [
  { value: 'semua', label: 'Semua', count: props.loading ? '–' : props.counts?.all },
  { value: 'belum', label: 'Belum dibayar', count: props.loading ? '–' : props.counts?.unpaid },
  { value: 'lunas', label: 'Lunas', count: props.loading ? '–' : props.counts?.paid },
])
const months = [
  { value: '', label: 'Semua tanggal' },
  ...recentMonths().map(({ value }) => {
    const [y, m] = value.split('-').map(Number)
    const last = new Date(y!, m!, 0).getDate()
    return { value, label: `1–${last} ${monthName(y!, m!)} ${y}` }
  }),
]

const searchBox = useTemplateRef('searchBox')
defineExpose({ focusSearch: () => searchBox.value?.focus() })
</script>

<template>
  <AppTabs v-model="status" label="Status pembayaran" :tabs="tabs" />
  <div class="flex flex-wrap items-end gap-md max-lg:w-full">
    <AppSelect
      v-model="month"
      label="Tanggal"
      :icon="Calendar"
      picker
      :options="months"
      class="max-lg:w-full lg:w-62"
    />
    <SearchBox
      ref="searchBox"
      v-model="search"
      label="Cari nota"
      placeholder="Cari nomor nota atau penerima"
    />
  </div>
</template>
