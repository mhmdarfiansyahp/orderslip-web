<script setup lang="ts">
import { Box, Search } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import PageHeader from '@/components/layout/PageHeader.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppTabs from '@/components/ui/AppTabs.vue'
import DataTable from '@/components/ui/DataTable.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import SearchBox from '@/components/ui/SearchBox.vue'
import TableSkeletonRow from '@/components/ui/TableSkeletonRow.vue'
import { alertError, alertSuccess, confirmDanger } from '@/composables/useAlert'
import { useAsync } from '@/composables/useAsync'
import { errorMessage } from '@/core/api/api-error'
import { deleteItem, listItems, updateItem } from '@/services/item.service'
import { listUnits } from '@/services/unit.service'
import type { Item } from '@/types/item'
import ItemFormDrawer from '../components/ItemFormDrawer.vue'
import ItemRow from '../components/ItemRow.vue'
import { seedWarungMakan } from '../seed-template'

const { data, error, loading, showSkeleton, reload } = useAsync(async () => {
  const [items, units] = await Promise.all([listItems(), listUnits()])
  return { items: items.sort((a, b) => a.sortOrder - b.sortOrder), units }
})
const items = computed(() => data.value?.items ?? [])

const tab = ref('all')
const search = ref('')
const filtered = computed(() =>
  items.value.filter(
    (i) =>
      (tab.value === 'all' || i.isActive === (tab.value === 'active')) &&
      i.name.toLowerCase().includes(search.value.trim().toLowerCase()),
  ),
)
const tabs = computed(() => {
  const active = items.value.filter((i) => i.isActive).length
  const count = (n: number) => (data.value ? n : '–')
  return [
    { value: 'all', label: 'Semua', count: count(items.value.length) },
    { value: 'active', label: 'Aktif', count: count(active) },
    { value: 'inactive', label: 'Nonaktif', count: count(items.value.length - active) },
  ]
})
// Urutan hanya bisa diubah saat daftar lengkap tampil.
const canReorder = computed(() => tab.value === 'all' && !search.value.trim())

const moving = ref(false)
async function move(index: number, step: -1 | 1) {
  if (moving.value) return
  moving.value = true
  const order = [...items.value]
  ;[order[index], order[index + step]] = [order[index + step]!, order[index]!]
  try {
    // shortcut: satu PUT per barang yang nomornya berubah, ganti saat API punya endpoint urutan.
    for (const [i, item] of order.entries())
      if (item.sortOrder !== i + 1) await updateItem(item.id, { ...item, sortOrder: i + 1 })
  } catch (e) {
    alertError(errorMessage(e))
  } finally {
    await reload()
    moving.value = false
  }
}

const editing = ref<{ item?: Item }>()
function saved(name: string) {
  editing.value = undefined
  reload()
  alertSuccess(`${name} disimpan`)
}

const seeding = ref(false)
async function seed() {
  seeding.value = true
  try {
    await seedWarungMakan()
    alertSuccess('Barang dari template ditambahkan')
  } catch (e) {
    alertError(errorMessage(e))
  } finally {
    await reload()
    seeding.value = false
  }
}

async function remove(item: Item) {
  if (!(await confirmDanger(`Hapus ${item.name}?`, 'Nota lama tidak berubah.', 'Ya, hapus barang')))
    return
  try {
    await deleteItem(item.id)
    reload()
    alertSuccess(`${item.name} dihapus`)
  } catch (e) {
    alertError(errorMessage(e))
  }
}
</script>

<template>
  <PageHeader
    title="Barang"
    inline
    subtitle="Daftar barang dan harga terakhir yang muncul di aplikasi HP saat membuat nota."
    subtitle-short="Daftar barang yang bisa dipilih saat membuat nota."
  >
    <AppButton :disabled="!data && !loading" @click="editing = {}"
      ><span>Tambah<span class="max-lg:sr-only"> barang</span></span></AppButton
    >
  </PageHeader>

  <DataTable
    caption="Barang"
    :loading="loading && !data"
    :skeleton="showSkeleton && !data"
    :error="error"
    :empty="!filtered.length"
    :rows="6"
    @retry="reload"
  >
    <template #skeleton><TableSkeletonRow /></template>
    <template #filters>
      <AppTabs v-model="tab" label="Status barang" :tabs="tabs" />
      <SearchBox v-model="search" label="Cari barang" placeholder="Cari nama barang" />
    </template>
    <template #head>
      <tr class="h-11 text-left">
        <th scope="col" class="px-page font-normal xl:w-38.5">Urutan</th>
        <th scope="col" class="px-md font-normal">Nama barang</th>
        <th scope="col" class="px-md font-normal xl:w-37.5">Satuan</th>
        <th scope="col" class="px-md text-right font-normal xl:w-41.5">Harga terakhir</th>
        <th scope="col" class="px-md font-normal xl:w-35">Status</th>
        <th scope="col" class="px-page text-right font-normal xl:w-56">Aksi</th>
      </tr>
    </template>
    <ItemRow
      v-for="item in filtered"
      :key="item.id"
      :item="item"
      :position="items.indexOf(item) + 1"
      :can-up="canReorder && !moving && items.indexOf(item) > 0"
      :can-down="canReorder && !moving && items.indexOf(item) < items.length - 1"
      @move="(step) => move(items.indexOf(item), step)"
      @edit="editing = { item }"
      @remove="remove(item)"
    />
    <template #empty>
      <EmptyState
        v-if="!items.length"
        :icon="Box"
        title="Belum ada barang"
        description="Tambahkan barang yang sering dipesan, misalnya Daging (kg) atau Ayam (ekor). Barang akan muncul di aplikasi HP saat membuat nota."
      >
        <AppButton @click="editing = {}">Tambah barang pertama</AppButton>
        <AppButton variant="outline" :loading="seeding" @click="seed">
          Isi dari template Warung makan
        </AppButton>
      </EmptyState>
      <EmptyState
        v-else
        :icon="Search"
        title="Barang tidak ditemukan"
        description="Coba kata atau tab lain."
      >
        <AppButton variant="outline" @click="((search = ''), (tab = 'all'))"
          >Hapus pencarian</AppButton
        >
      </EmptyState>
    </template>
    <template v-if="data" #footer>
      {{ items.length }} barang · urutan sama dengan tampilan di aplikasi HP<span class="lg:hidden"
        >. Atur urutan lewat “Ubah”.</span
      >
    </template>
  </DataTable>

  <ItemFormDrawer
    v-if="editing && data"
    :item="editing.item"
    :items="items"
    :units="data.units"
    @close="editing = undefined"
    @saved="saved"
  />
</template>
