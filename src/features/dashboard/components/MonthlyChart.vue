<script setup lang="ts">
import { computed, onScopeDispose, ref } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  BarElement,
  CategoryScale,
  Chart,
  LinearScale,
  Tooltip,
  type ChartOptions,
  type Plugin,
} from 'chart.js'
import { formatNumber, monthName, rupiah } from '@/core/utils/format'
import type { MonthlyTotal } from '@/types/dashboard'

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip)

const props = defineProps<{ months: MonthlyTotal[]; loading?: boolean }>()
const skeletonBars = ['h-28', 'h-36', 'h-24', 'h-40', 'h-32', 'h-45']
const asTable = ref(false)
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const css = getComputedStyle(document.documentElement)
const token = (name: string) => css.getPropertyValue(`--color-${name}`).trim()
Chart.defaults.font.family = getComputedStyle(document.body).fontFamily
const juta = (n: number) => `${formatNumber(Math.round(n / 1e5) / 10)} jt`

const range = computed(() => {
  const first = props.months[0]
  const last = props.months.at(-1)
  if (!first || !last) return ''
  const from = monthName(first.year, first.month)
  const year = first.year === last.year ? '' : ` ${first.year}`
  return `${from}${year} sampai ${monthName(last.year, last.month)} ${last.year}`
})

const data = computed(() => ({
  labels: props.months.map((m) => monthName(m.year, m.month, 'short')),
  datasets: [
    {
      data: props.months.map((m) => m.total),
      backgroundColor: token('primary'),
      hoverBackgroundColor: token('primary'),
      borderRadius: 4,
      maxBarThickness: 48,
    },
  ],
}))

// Di HP dan tablet: tanpa sumbu angka, nilai ditulis di atas tiap batang.
const media = window.matchMedia('(max-width: 1023.98px)')
const compact = ref(media.matches)
const onMedia = () => (compact.value = media.matches)
media.addEventListener('change', onMedia)
onScopeDispose(() => media.removeEventListener('change', onMedia))

const hovered = ref(-1)
const decorations: Plugin<'bar'> = {
  id: 'decorations',
  // Label bulan ikut menebal. Bukan onHover: itu tidak dipanggil saat kursor keluar area.
  afterEvent(chart) {
    const index = chart.getActiveElements()[0]?.index ?? -1
    if (index === hovered.value) return
    hovered.value = index
    requestAnimationFrame(() => chart.canvas && chart.update('none'))
  },
  // Kolom bulan di bawah kursor diberi latar biru muda.
  beforeDatasetsDraw(chart) {
    const active = chart.getActiveElements()[0]
    if (!active) return
    const { ctx, chartArea } = chart
    const width = (chartArea.width / props.months.length) * 0.92
    ctx.save()
    ctx.fillStyle = token('primary-soft')
    ctx.beginPath()
    ctx.roundRect(active.element.x - width / 2, chartArea.top, width, chartArea.height, 6)
    ctx.fill()
    ctx.restore()
  },
  // Layar lebar: nilai hanya di batang bulan terakhir, di dalam batang bila muat.
  afterDatasetsDraw(chart) {
    const { ctx } = chart
    ctx.save()
    ctx.textAlign = 'center'
    chart.getDatasetMeta(0).data.forEach((bar, i) => {
      const value = props.months[i]?.total
      const last = i === props.months.length - 1
      if (!value || (!media.matches && !last)) return
      const inside = !media.matches && chart.chartArea.bottom - bar.y > 28
      ctx.font = `${last ? 600 : 400} 11px ${getComputedStyle(chart.canvas).fontFamily}`
      ctx.fillStyle = token(inside ? 'on-primary' : last ? 'text' : 'text-secondary')
      ctx.fillText(juta(value), bar.x, inside ? bar.y + 17 : bar.y - 6)
    })
    ctx.restore()
  },
}

const emphasized = (i: number) => i === props.months.length - 1 || i === hovered.value
const options = computed<ChartOptions<'bar'>>(() => ({
  responsive: true,
  maintainAspectRatio: false,
  animation: reducedMotion ? false : undefined,
  // Area hover = satu kolom bulan penuh.
  interaction: { mode: 'index', intersect: false },
  layout: { padding: { top: 18 } },
  plugins: {
    tooltip: {
      backgroundColor: token('text'),
      displayColors: false,
      caretSize: 0,
      cornerRadius: 8,
      padding: 10,
      titleFont: { size: 12, weight: 'normal' },
      titleMarginBottom: 4,
      bodyFont: { size: 16, weight: 'bold' },
      footerFont: { size: 12, weight: 'normal' },
      footerMarginTop: 4,
      callbacks: {
        title: (items) => {
          const m = props.months[items[0]?.dataIndex ?? -1]
          return m ? `${monthName(m.year, m.month)} ${m.year}` : ''
        },
        label: (c) => rupiah(c.raw as number),
        // shortcut: desain juga menulis kg, tambah saat API mengirim jumlah per bulan.
        footer: (items) => `${props.months[items[0]?.dataIndex ?? -1]?.slipCount ?? 0} nota`,
      },
    },
  },
  scales: {
    x: {
      grid: { display: false },
      border: { color: token('border') },
      ticks: {
        color: (c) => token(emphasized(c.index) ? 'text' : 'text-secondary'),
        font: (c) => ({ size: 11, weight: emphasized(c.index) ? 600 : 400 }),
      },
    },
    y: {
      display: !compact.value,
      beginAtZero: true,
      border: { display: false },
      grid: { color: token('border') },
      ticks: {
        maxTicksLimit: 4,
        padding: 8,
        color: token('text-secondary'),
        font: { size: 11 },
        callback: (v) => (Number(v) ? juta(Number(v)) : '0'),
      },
    },
  },
}))
</script>

<template>
  <div class="mb-lg flex items-start justify-between gap-md">
    <div>
      <h2 class="text-section-title font-semibold">Belanja 6 bulan terakhir</h2>
      <p class="text-label text-text-secondary">
        Total belanja per bulan<template v-if="range">, {{ range }}</template>
      </p>
    </div>
    <button
      v-if="!loading"
      type="button"
      class="min-h-11 shrink-0 cursor-pointer font-semibold text-primary hover:underline"
      :aria-pressed="asTable"
      @click="asTable = !asTable"
    >
      <span class="max-md:sr-only">Lihat sebagai </span
      ><span class="max-md:inline-block max-md:first-letter:uppercase">{{
        asTable ? 'grafik' : 'tabel'
      }}</span>
    </button>
  </div>
  <div
    v-if="loading"
    class="flex h-60 animate-pulse items-end justify-around gap-md px-lg pb-lg"
    aria-hidden="true"
  >
    <div
      v-for="(height, i) in skeletonBars"
      :key="i"
      class="w-full max-w-12 rounded-t-sm bg-border"
      :class="height"
    />
  </div>
  <table v-else-if="asTable" class="w-full text-left">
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
      :plugins="[decorations]"
      aria-label="Grafik total belanja 6 bulan terakhir"
      role="img"
    />
  </div>
</template>
