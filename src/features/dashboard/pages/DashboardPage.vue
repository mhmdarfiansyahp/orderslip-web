<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { Calendar } from 'lucide-vue-next'
import PageHeader from '@/components/layout/PageHeader.vue'
import SlipRow from '@/components/slip/SlipRow.vue'
import SlipTableHead from '@/components/slip/SlipTableHead.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import DataTable from '@/components/ui/DataTable.vue'
import StatCard from '@/components/ui/StatCard.vue'
import { useAsync } from '@/composables/useAsync'
import { useMarkPaid } from '@/composables/useMarkPaid'
import { formatNumber, monthName, recentMonths, rupiah } from '@/core/utils/format'
import { getDashboard } from '@/services/dashboard.service'
import MonthlyChart from '../components/MonthlyChart.vue'
import TopItems from '../components/TopItems.vue'

const months = recentMonths()
const selected = ref(months[0]!.value)
const { data, error, loading, reload } = useAsync(() => {
  const [year, month] = selected.value.split('-').map(Number)
  return getDashboard(year!, month!)
})
watch(selected, reload)
const { busyId, pay } = useMarkPaid(reload)

const previous = computed(() => {
  const d = data.value
  return d ? d.last6Months.at(-2) : undefined
})
const change = computed(() => {
  const prev = previous.value
  if (!data.value || !prev?.total) return 'Belum ada pembanding'
  const percent = Math.round(((data.value.monthTotal - prev.total) / prev.total) * 100)
  return `${percent >= 0 ? 'Naik' : 'Turun'} ${Math.abs(percent)}% dari ${monthName(prev.year, prev.month)}`
})
</script>

<template>
  <PageHeader
    title="Ringkasan"
    subtitle="Gambaran belanja dan nota usaha Anda."
    actions-class="max-md:w-full"
  >
    <AppSelect
      v-model="selected"
      label="Pilih bulan"
      hide-label
      picker
      :icon="Calendar"
      :options="months"
      class="w-52 max-md:w-full"
    />
  </PageHeader>

  <div class="grid gap-lg md:grid-cols-2 xl:grid-cols-4">
    <StatCard
      primary
      label="Belum dibayar"
      :loading="loading"
      :value="rupiah(data?.unpaidTotal ?? 0)"
      :note="`${data?.unpaidCount ?? 0} nota belum lunas`"
    />
    <StatCard
      label="Total belanja bulan ini"
      :loading="loading"
      :value="rupiah(data?.monthTotal ?? 0)"
      :note="change"
    />
    <StatCard
      label="Jumlah nota"
      :loading="loading"
      :value="`${data?.monthSlipCount ?? 0} nota`"
      :note="data ? `Dikirim bulan ${monthName(data.year, data.month)}` : 'Di bulan yang dipilih'"
    />
    <!-- shortcut: satuan campuran dijumlahkan apa adanya, sama dengan angka dari API. -->
    <StatCard
      label="Total qty"
      :loading="loading"
      :value="formatNumber(data?.monthItemQuantity ?? 0)"
      note="Dari semua barang"
    />
  </div>

  <div class="mt-page grid gap-lg xl:grid-cols-[7fr_4fr]">
    <section class="min-w-0 rounded-card border border-border bg-surface p-page">
      <MonthlyChart v-if="data && !loading" :months="data.last6Months" />
      <div v-else class="h-72 animate-pulse rounded-control bg-muted" />
    </section>
    <section class="rounded-card border border-border bg-surface p-page">
      <TopItems v-if="data && !loading" :items="data.topItems" />
      <div v-else class="h-72 animate-pulse rounded-control bg-muted" />
    </section>
  </div>

  <DataTable
    class="mt-page max-lg:border max-lg:bg-surface max-lg:p-lg"
    caption="Nota belum dibayar"
    :loading="loading"
    :skeleton="loading"
    :rows="3"
    :error="error"
    :empty="!data?.unpaidSlips.length"
    @retry="reload"
  >
    <template #filters>
      <div class="max-lg:flex max-lg:min-h-11 max-lg:items-center">
        <h2 class="text-section-title font-semibold">Nota belum dibayar</h2>
        <p class="text-label text-text-secondary max-lg:hidden">
          Tandai lunas setelah dibayar cash.
        </p>
      </div>
      <RouterLink
        to="/slips"
        class="inline-flex min-h-11 items-center font-semibold text-primary hover:underline"
      >
        <span>Lihat semua<span class="max-md:sr-only"> nota</span></span>
      </RouterLink>
    </template>
    <template #head><SlipTableHead /></template>
    <SlipRow
      v-for="slip in data?.unpaidSlips"
      :key="slip.id"
      :slip="{ ...slip, paymentStatus: 'Unpaid' }"
      :busy="busyId === slip.id"
      @pay="pay(slip)"
    />
    <template #empty>
      <p class="px-page py-main text-center text-text-secondary">Semua nota sudah lunas.</p>
    </template>
  </DataTable>
</template>
