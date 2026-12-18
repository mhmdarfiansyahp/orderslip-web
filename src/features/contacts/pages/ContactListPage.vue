<script setup lang="ts">
import { Users, Search } from 'lucide-vue-next'
import { computed, ref, watch } from 'vue'
import PageHeader from '@/components/layout/PageHeader.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppTabs from '@/components/ui/AppTabs.vue'
import DataTable from '@/components/ui/DataTable.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import SearchBox from '@/components/ui/SearchBox.vue'
import { alertError, alertSuccess, confirmDanger } from '@/composables/useAlert'
import { useAsync } from '@/composables/useAsync'
import { errorMessage } from '@/core/api/api-error'
import { deleteContact, listContacts, updateContact } from '@/services/contact.service'
import { listAllSlips } from '@/services/slip.service'
import type { Contact } from '@/types/contact'
import ContactFormDrawer from '../components/ContactFormDrawer.vue'
import ContactRow from '../components/ContactRow.vue'
import ContactSkeletonRow from '../components/ContactSkeletonRow.vue'

const { data, error, loading, showSkeleton, reload } = useAsync(listContacts)
const contacts = computed(() => data.value ?? [])

// shortcut: satu permintaan nota per kontak, ganti saat API kontak mengirim total belum dibayar.
const debts = ref<Record<string, { total: number; unpaid: number; all: number }>>({})
watch(contacts, (list) =>
  list.forEach(async ({ id }) => {
    // Gagal: kolom tetap "—", daftar kontak tidak ikut gagal.
    const slips = await listAllSlips({ contactId: id }).catch(() => null)
    if (!slips) return
    const unpaid = slips.filter((s) => s.paymentStatus !== 'Paid')
    debts.value[id] = {
      total: unpaid.reduce((sum, s) => sum + s.total, 0),
      unpaid: unpaid.length,
      all: slips.length,
    }
  }),
)

const tab = ref('all')
const search = ref('')
const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  const digits = q.replace(/\D/g, '').replace(/^0/, '62')
  return contacts.value.filter(
    (c) =>
      (tab.value === 'all' || c.type === tab.value) &&
      (c.name.toLowerCase().includes(q) || (!!digits && !!c.whatsAppNumber?.includes(digits))),
  )
})
const tabs = computed(() => {
  const suppliers = contacts.value.filter((c) => c.type === 'Supplier').length
  const count = (n: number) => (data.value ? n : '–')
  return [
    { value: 'all', label: 'Semua', count: count(contacts.value.length) },
    { value: 'Supplier', label: 'Pemasok', count: count(suppliers) },
    { value: 'Customer', label: 'Pelanggan', count: count(contacts.value.length - suppliers) },
  ]
})

const editing = ref<{ contact?: Contact }>()
function saved(name: string) {
  editing.value = undefined
  reload()
  alertSuccess(`${name} disimpan`)
}

async function makeDefault(contact: Contact) {
  try {
    await updateContact(contact.id, { ...contact, isDefault: true })
    reload()
    alertSuccess(`${contact.name} jadi kontak default`)
  } catch (e) {
    alertError(errorMessage(e))
  }
}

async function remove(contact: Contact) {
  if (contact.isDefault)
    return alertError('Kontak default tidak bisa dihapus. Jadikan kontak lain default dulu.')
  if (
    !(await confirmDanger(
      `Hapus ${contact.name}?`,
      'Nota lama tetap menyimpan nama ini.',
      'Ya, hapus kontak',
    ))
  )
    return
  try {
    await deleteContact(contact.id)
    reload()
    alertSuccess(`${contact.name} dihapus`)
  } catch (e) {
    alertError(errorMessage(e))
  }
}
</script>

<template>
  <PageHeader
    title="Kontak"
    subtitle="Penerima nota (Kepada Yth.)."
    subtitle-more="Nomor WhatsApp dipakai saat membagikan nota dari aplikasi HP."
  >
    <AppButton :disabled="!data && !loading" @click="editing = {}">
      <span>Tambah<span class="max-lg:sr-only"> kontak</span></span>
    </AppButton>
  </PageHeader>

  <DataTable
    caption="Kontak"
    :loading="loading && !data"
    :skeleton="showSkeleton && !data"
    :error="error"
    :empty="!filtered.length"
    :rows="4"
    @retry="reload"
  >
    <template #skeleton><ContactSkeletonRow /></template>
    <template #filters>
      <AppTabs v-model="tab" label="Tipe kontak" :tabs="tabs" />
      <SearchBox v-model="search" label="Cari kontak" placeholder="Cari nama atau nomor" />
    </template>
    <template #head>
      <tr class="h-11 text-left">
        <th scope="col" class="px-page font-normal">Nama kontak</th>
        <th scope="col" class="px-md font-normal">Tipe</th>
        <th scope="col" class="px-md font-normal">WhatsApp</th>
        <th scope="col" class="px-md text-right font-normal">Belum dibayar</th>
        <th scope="col" class="px-page text-right font-normal">Aksi</th>
      </tr>
    </template>
    <ContactRow
      v-for="contact in filtered"
      :key="contact.id"
      :contact="contact"
      :debt="debts[contact.id]"
      @make-default="makeDefault(contact)"
      @edit="editing = { contact }"
      @remove="remove(contact)"
    />
    <template #empty>
      <EmptyState
        v-if="!contacts.length"
        :icon="Users"
        title="Belum ada kontak"
        description="Tambahkan pemasok atau pelanggan beserta nomor WhatsApp-nya, supaya bisa dipilih di “Kepada Yth.” saat membuat nota di aplikasi HP."
      >
        <AppButton @click="editing = {}">Tambah kontak pertama</AppButton>
      </EmptyState>
      <EmptyState
        v-else
        :icon="Search"
        title="Kontak tidak ditemukan"
        description="Coba kata atau tab lain."
      >
        <AppButton variant="outline" @click="((search = ''), (tab = 'all'))"
          >Hapus pencarian</AppButton
        >
      </EmptyState>
    </template>
    <template v-if="data" #footer>
      {{ contacts.length }} kontak · kontak default otomatis terpilih di “Kepada Yth.” saat membuat
      nota baru di aplikasi HP
    </template>
  </DataTable>

  <ContactFormDrawer
    v-if="editing"
    :contact="editing.contact"
    @close="editing = undefined"
    @saved="saved"
  />
</template>
