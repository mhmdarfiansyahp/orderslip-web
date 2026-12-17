<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '@/core/utils/format'
import type { TopItem } from '@/types/dashboard'

const props = defineProps<{ items: TopItem[]; loading?: boolean }>()
const skeletonLines = [
  ['w-1/4', 'w-full'],
  ['w-1/5', 'w-6/7'],
  ['w-2/7', 'w-5/7'],
  ['w-1/6', 'w-4/7'],
  ['w-2/9', 'w-1/2'],
]
const top = computed(() => props.items.slice(0, 5))
const max = computed(() => Math.max(1, ...top.value.map((i) => i.quantity)))
</script>

<template>
  <h2 class="text-section-title font-semibold">5 barang terbanyak</h2>
  <p class="mb-lg text-label text-text-secondary">Jumlah dipesan bulan ini</p>
  <div v-if="loading" class="flex animate-pulse flex-col gap-xl" aria-hidden="true">
    <div v-for="([name, bar], i) in skeletonLines" :key="i">
      <div class="h-3 rounded-pill bg-border" :class="name" />
      <div class="mt-md h-2 rounded-pill bg-muted" :class="bar" />
    </div>
  </div>
  <p v-else-if="!top.length" class="text-text-secondary">Belum ada barang di bulan ini.</p>
  <ol v-if="!loading" class="flex flex-col gap-md">
    <li v-for="item in top" :key="`${item.itemName}-${item.unitName}`">
      <div class="mb-xs flex justify-between gap-md text-body">
        <span class="font-semibold">{{ item.itemName }}</span>
        <span class="text-text-secondary"
          >{{ formatNumber(item.quantity) }} {{ item.unitName }}</span
        >
      </div>
      <div
        class="h-3 rounded-sm bg-primary"
        :style="{ width: `${(Math.max(0, item.quantity) / max) * 100}%` }"
      />
    </li>
  </ol>
</template>
