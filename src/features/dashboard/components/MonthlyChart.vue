<script setup lang="ts">
import { computed, ref } from 'vue'
import { Bar } from 'vue-chartjs'
import { BarElement, CategoryScale, Chart, LinearScale, Tooltip } from 'chart.js'
import { formatNumber, monthName, rupiah } from '@/core/utils/format'
import type { MonthlyTotal } from '@/types/dashboard'

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip)

const props = defineProps<{ months: MonthlyTotal[] }>()
const asTable = ref(false)
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const primary = getComputedStyle(document.documentElement).getPropertyValue('--color-primary')

const data = computed(() => ({
  labels: props.months.map((m) => monthName(m.year, m.month, 'short')),
  datasets: [
    {
      data: props.months.map((m) => m.total),
      backgroundColor: primary,
      borderRadius: 4,
      maxBarThickness: 48,
    },
  ],
}))
const options = {
  responsive: true,
  maintainAspectRatio: false,
  animation: reducedMotion ? (false as const) : undefined,
  // Area hover = satu kolom bulan penuh.
  interaction: { mode: 'index' as const, intersect: false },
  plugins: { tooltip: { callbacks: { label: (c: { raw: unknown }) => rupiah(c.raw as number) } } },
  scales: {
    x: { grid: { display: false } },
    y: {
      beginAtZero: true,
      ticks: {
        callback: (v: string | number) => (Number(v) ? `${formatNumber(Number(v) / 1e6)} jt` : '0'),
      },
    },
  },
}
</script>

<template>
  <div class="mb-lg flex items-start justify-between gap-md">
    <h2 class="text-section-title font-semibold">Belanja 6 bulan terakhir</h2>
    <button
      type="button"
      class="min-h-11 shrink-0 cursor-pointer font-semibold text-primary hover:underline"
      :aria-pressed="asTable"
      @click="asTable = !asTable"
    >
      {{ asTable ? 'Lihat sebagai grafik' : 'Lihat sebagai tabel' }}
    </button>
  </div>
  <table v-if="asTable" class="w-full text-left">
    <thead class="text-label text-text-secondary">
      <tr>
        <th scope="col" class="py-sm font-normal">Bulan</th>
        <th scope="col" class="text-right font-normal">Total belanja</th>
        <th scope="col" class="text-right font-normal">Jumlah nota</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="m in months" :key="`${m.year}-${m.month}`" class="border-t border-border">
        <td class="py-sm">{{ monthName(m.year, m.month) }} {{ m.year }}</td>
        <td class="text-right">{{ rupiah(m.total) }}</td>
        <td class="text-right">{{ m.slipCount }}</td>
      </tr>
    </tbody>
  </table>
  <div v-else class="h-60">
    <Bar
      :data="data"
      :options="options"
      aria-label="Grafik total belanja 6 bulan terakhir"
      role="img"
    />
  </div>
</template>
