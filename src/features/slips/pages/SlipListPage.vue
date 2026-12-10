<script setup lang="ts">
import { computed, ref, useTemplateRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeader from '@/components/layout/PageHeader.vue'
import SlipRow from '@/components/slip/SlipRow.vue'
import SlipTableHead from '@/components/slip/SlipTableHead.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppTabs from '@/components/ui/AppTabs.vue'
import DataTable from '@/components/ui/DataTable.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import Pagination from '@/components/ui/Pagination.vue'
import SearchBox from '@/components/ui/SearchBox.vue'
import { alertError } from '@/composables/useAlert'
import { useAsync } from '@/composables/useAsync'
import { useMarkPaid } from '@/composables/useMarkPaid'
import { errorMessage } from '@/core/api/api-error'
import { downloadCsv } from '@/core/utils/csv'
import { debounce } from '@/core/utils/debounce'
import { recentMonths } from '@/core/utils/format'
import { listAllSlips, listSlips } from '@/services/slip.service'
import type { SlipSummary } from '@/types/slip'

const PAGE_SIZE = 10
const route = useRoute()
const router = useRouter()
const param = (key: string) => String(route.query[key] ?? '')

/** Filter disimpan di URL. Ganti filter = kembali ke halaman 1. */
function setQuery(changes: Record<string, string>) {
  const query = { ...route.query, page: '', ...changes }
  router.replace({ query: Object.fromEntries(Object.entries(query).filter(([, v]) => v)) })
}

const status = computed({
  get: () => param('status') || 'semua',
  set: (v) => setQuery({ status: v === 'semua' ? '' : v }),
})
const month = computed({
  get: () => param('from').slice(0, 7),
  set: (v) => {
    if (!v) return setQuery({ from: '', to: '' })
    const [y, m] = v.split('-').map(Number)
    setQuery({ from: `${v}-01`, to: `${v}-${new Date(y!, m!, 0).getDate()}` })
  },
})
const page = computed(() => Math.max(1, Number(param('page')) || 1))
const search = ref(param('q'))
watch(
  search,
  debounce((q: string) => setQuery({ q: q.trim() })),
)

// Tombol Back browser mengubah ?q=, kolom cari ikut.
watch(
  () => param('q'),
  (q) => q !== search.value.trim() && (search.value = q),
)

const dates = () => ({ from: param('from') || undefined, to: param('to') || undefined })
const paymentStatus = () =>
  status.value === 'belum'
    ? ('Unpaid' as const)
    : status.value === 'lunas'
      ? ('Paid' as const)
      : undefined
const matches = (s: SlipSummary) =>
  `${s.number} ${s.contactName}`.toLowerCase().includes(param('q').toLowerCase())

const { data, error, loading, showSkeleton, reload } = useAsync(async (signal) => {
  const base = dates()
  const count = (p?: 'Unpaid' | 'Paid') =>
    listSlips({ ...base, paymentStatus: p, pageSize: 1 }, signal).then((r) => r.totalCount)
  const filter = { ...base, paymentStatus: paymentStatus() }
  const list = param('q')
    ? listAllSlips(filter, signal).then((all) => {
        const found = all.filter(matches)
        return {
          items: found.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE),
          totalCount: found.length,
        }
      })
    : listSlips({ ...filter, page: page.value, pageSize: PAGE_SIZE }, signal)
  const [result, all, unpaid, paid] = await Promise.all([
    list,
    count(),
    count('Unpaid'),
    count('Paid'),
  ])
  return { ...result, counts: { all, unpaid, paid } }
})
watch(
  () => route.fullPath,
  () => route.path === '/slips' && reload(),
)
const { busyId, pay } = useMarkPaid(reload)

const tabs = computed(() => [
  { value: 'semua', label: 'Semua', count: data.value?.counts.all },
  { value: 'belum', label: 'Belum dibayar', count: data.value?.counts.unpaid },
  { value: 'lunas', label: 'Lunas', count: data.value?.counts.paid },
])
const months = [{ value: '', label: 'Semua tanggal' }, ...recentMonths()]

const searchBox = useTemplateRef('searchBox')
function clearSearch() {
  search.value = ''
  searchBox.value?.focus()
}

const exporting = ref(false)
async function exportCsv() {
  exporting.value = true
  try {
    const all = await listAllSlips({ ...dates(), paymentStatus: paymentStatus() })
    downloadCsv('riwayat-nota.csv', [
      ['No. Nota', 'Tanggal', 'Kepada Yth.', 'Total', 'Status'],
      ...all
        .filter(matches)
        .map((s) => [
          s.number,
          s.slipDate,
          s.contactName,
          s.total,
          s.paymentStatus === 'Paid' ? 'Lunas' : 'Belum dibayar',
        ]),
    ])
  } catch (e) {
    alertError(errorMessage(e), exportCsv)
  } finally {
    exporting.value = false
  }
}
</script>

<template>
  <PageHeader title="Riwayat Nota" subtitle="Semua nota yang dibuat dari aplikasi OrderSlip di HP.">
    <AppButton variant="outline" :loading="exporting" loading-text="Menyiapkan…" @click="exportCsv">
      Ekspor Excel
    </AppButton>
  </PageHeader>

  <DataTable
    caption="Nota"
    :loading="loading"
    :skeleton="showSkeleton"
    :rows="PAGE_SIZE"
    :error="error"
    :empty="!data?.items.length"
    @retry="reload"
  >
    <template #filters>
      <AppTabs v-model="status" label="Status pembayaran" :tabs="tabs" />
      <div class="flex flex-wrap items-end gap-md max-md:w-full">
        <AppSelect
          v-model="month"
          label="Tanggal"
          :options="months"
          class="max-md:w-full md:w-56"
        />
        <SearchBox
          ref="searchBox"
          v-model="search"
          label="Cari nota"
          placeholder="Cari nomor nota atau penerima"
        />
      </div>
    </template>
    <template #head><SlipTableHead /></template>
    <SlipRow
      v-for="slip in data?.items"
      :key="slip.id"
      :slip="slip"
      :busy="busyId === slip.id"
      @pay="pay(slip)"
    />
    <template #empty>
      <EmptyState
        v-if="param('q')"
        title="Tidak ada nota yang cocok"
        :description="`Tidak ada nota dengan kata “${param('q')}”. Coba nomor nota atau nama penerima lain, atau ganti rentang tanggal.`"
      >
        <AppButton variant="outline" @click="clearSearch">Hapus pencarian</AppButton>
      </EmptyState>
      <EmptyState
        v-else-if="status === 'belum'"
        title="Semua nota sudah lunas"
        description="Tidak ada nota yang menunggu pembayaran."
      />
      <EmptyState
        v-else
        title="Belum ada nota"
        description="Nota dibuat dari aplikasi OrderSlip di HP. Coba ganti rentang tanggal."
      />
    </template>
    <template #footer>
      <Pagination
        :page="page"
        :page-size="PAGE_SIZE"
        :total="data?.totalCount ?? 0"
        noun="nota"
        :loading="loading"
        @change="(p) => setQuery({ page: String(p) })"
      />
    </template>
  </DataTable>
</template>
