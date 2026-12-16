<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import PageHeader from '@/components/layout/PageHeader.vue'
import SlipRow from '@/components/slip/SlipRow.vue'
import SlipTableHead from '@/components/slip/SlipTableHead.vue'
import AppButton from '@/components/ui/AppButton.vue'
import DataTable from '@/components/ui/DataTable.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import Pagination from '@/components/ui/Pagination.vue'
import { alertError } from '@/composables/useAlert'
import { useMarkPaid } from '@/composables/useMarkPaid'
import { errorMessage } from '@/core/api/api-error'
import { getSlip } from '@/services/slip.service'
import SlipFilters from '../components/SlipFilters.vue'
import { downloadNota } from '../nota-png'
import { PAGE_SIZE, useSlipList } from '../useSlipList'

const {
  status,
  month,
  search,
  query,
  page,
  setPage,
  isMobile,
  data,
  error,
  loading,
  showSkeleton,
  reload,
  exporting,
  exportExcel,
} = useSlipList()
const { busyId, pay } = useMarkPaid(reload)

const downloadingId = ref('')
async function download(id: string) {
  downloadingId.value = id
  try {
    await downloadNota(await getSlip(id))
  } catch (e) {
    alertError(errorMessage(e), () => download(id))
  } finally {
    downloadingId.value = ''
  }
}

const filters = useTemplateRef('filters')
function clearSearch() {
  search.value = ''
  filters.value?.focusSearch()
}
</script>

<template>
  <PageHeader
    title="Riwayat Nota"
    :subtitle="
      isMobile
        ? data
          ? `${data.counts.all} nota dari aplikasi HP`
          : 'Nota dari aplikasi HP'
        : 'Semua nota yang dibuat dari aplikasi OrderSlip di HP.'
    "
  >
    <AppButton
      variant="outline"
      :loading="exporting"
      loading-text="Menyiapkan…"
      @click="exportExcel"
    >
      <span>Ekspor<span class="max-lg:sr-only"> Excel</span></span>
    </AppButton>
  </PageHeader>

  <DataTable
    caption="Nota"
    :loading="loading"
    :skeleton="showSkeleton && !(isMobile && data)"
    :rows="PAGE_SIZE"
    :error="error"
    :empty="!data?.items.length"
    @retry="reload"
  >
    <template #filters>
      <SlipFilters
        ref="filters"
        v-model:status="status"
        v-model:month="month"
        v-model:search="search"
        :counts="data?.counts"
      />
    </template>
    <template #head><SlipTableHead /></template>
    <SlipRow
      v-for="slip in data?.items"
      :key="slip.id"
      :slip="slip"
      :busy="busyId === slip.id"
      :downloading="downloadingId === slip.id"
      @pay="pay(slip)"
      @download="download(slip.id)"
    />
    <template #empty>
      <EmptyState
        v-if="query"
        title="Tidak ada nota yang cocok"
        :description="`Tidak ada nota dengan kata “${query}”. Coba nomor nota atau nama penerima lain, atau ganti rentang tanggal.`"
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
      <div v-if="isMobile" class="flex flex-col items-center gap-sm">
        <p aria-live="polite">{{ data?.items.length }} dari {{ data?.totalCount }} nota</p>
        <AppButton
          v-if="data && data.items.length < data.totalCount"
          variant="outline"
          class="w-full"
          :loading="loading"
          @click="setPage(page + 1)"
        >
          Muat 10 nota lagi
        </AppButton>
      </div>
      <Pagination
        v-else
        :page="page"
        :page-size="PAGE_SIZE"
        :total="data?.totalCount ?? 0"
        noun="nota"
        :loading="loading"
        @change="setPage"
      />
    </template>
  </DataTable>
</template>
