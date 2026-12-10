<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '@/core/utils/format'
import type { TopItem } from '@/types/dashboard'

const props = defineProps<{ items: TopItem[] }>()
const top = computed(() => props.items.slice(0, 5))
const max = computed(() => Math.max(1, ...top.value.map((i) => i.quantity)))
</script>

<template>
  <h2 class="text-section-title font-semibold">5 barang terbanyak</h2>
  <p class="mb-lg text-label text-text-secondary">Jumlah dipesan bulan ini</p>
  <p v-if="!top.length" class="text-text-secondary">Belum ada barang di bulan ini.</p>
  <ol class="flex flex-col gap-md">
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
