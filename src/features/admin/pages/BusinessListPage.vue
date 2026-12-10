<script setup lang="ts">
import PageHeader from '@/components/layout/PageHeader.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppTabs from '@/components/ui/AppTabs.vue'
import DataTable from '@/components/ui/DataTable.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import Pagination from '@/components/ui/Pagination.vue'
import SearchBox from '@/components/ui/SearchBox.vue'
import { useAdminList } from '@/composables/useAdminList'
import { listBusinesses } from '@/services/admin.service'
import BusinessRow from '../components/BusinessRow.vue'

const { data, error, loading, showSkeleton, reload, tab, search, q, page, tabs } =
  useAdminList(listBusinesses)
const statusTabs = tabs('Tidak aktif')
</script>

<template>
  <PageHeader
    title="Daftar Usaha"
    subtitle="Semua usaha yang memakai OrderSlip. Data nota hanya bisa dilihat, tidak bisa diubah."
  />

  <DataTable
    caption="Usaha"
    :loading="loading"
    :skeleton="showSkeleton"
    :rows="6"
    :error="error"
    :empty="!data?.items.length"
    @retry="reload"
  >
    <template #filters>
      <AppTabs v-model="tab" label="Status usaha" :tabs="statusTabs" />
      <SearchBox v-model="search" label="Cari usaha" placeholder="Cari nama usaha atau pemilik" />
    </template>
    <template #head>
      <tr class="h-11 text-left">
        <th scope="col" class="px-page font-normal">Usaha</th>
        <th scope="col" class="px-md font-normal">Pemilik</th>
        <th scope="col" class="px-md font-normal">Terdaftar</th>
        <th scope="col" class="px-md text-right font-normal">Jumlah nota</th>
        <th scope="col" class="px-md font-normal">Terakhir aktif</th>
        <th scope="col" class="px-page text-right font-normal">Aksi</th>
      </tr>
    </template>
    <BusinessRow v-for="b in data?.items" :key="b.id" :business="b" />
    <template #empty>
      <EmptyState
        title="Tidak ada usaha yang cocok"
        :description="
          q
            ? `Tidak ada usaha dengan kata “${q}”. Coba nama usaha atau pemilik lain.`
            : 'Belum ada usaha di tab ini.'
        "
      >
        <AppButton v-if="q" variant="outline" @click="search = ''">Hapus pencarian</AppButton>
      </EmptyState>
    </template>
    <template #footer>
      <Pagination
        :page="page"
        :page-size="data?.pageSize ?? 6"
        :total="data?.totalCount ?? 0"
        noun="usaha"
        :loading="loading"
        @change="(p) => (page = p)"
      />
    </template>
  </DataTable>
</template>
