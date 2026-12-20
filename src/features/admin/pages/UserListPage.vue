<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '@/components/layout/PageHeader.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppTabs from '@/components/ui/AppTabs.vue'
import DataTable from '@/components/ui/DataTable.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import Pagination from '@/components/ui/Pagination.vue'
import SearchBox from '@/components/ui/SearchBox.vue'
import { alertSuccess } from '@/composables/useAlert'
import { useAdminList } from '@/composables/useAdminList'
import { useResetPassword } from '@/composables/useResetPassword'
import { useUserActive } from '@/composables/useUserActive'
import { listUsers } from '@/services/admin.service'
import { useAuthStore } from '@/stores/auth.store'
import TableSkeletonRow from '@/components/ui/TableSkeletonRow.vue'
import UserFormDrawer from '../components/UserFormDrawer.vue'
import UserRow from '../components/UserRow.vue'

const auth = useAuthStore()
const { data, error, loading, showSkeleton, reload, tab, search, page, tabs } =
  useAdminList(listUsers)
const statusTabs = tabs('Nonaktif')
const toggle = useUserActive(reload)
const resetPassword = useResetPassword()

const adding = ref(false)
function saved(name: string) {
  adding.value = false
  reload()
  alertSuccess(`Akun ${name} dibuat`)
}
</script>

<template>
  <PageHeader
    title="Daftar Pengguna"
    subtitle="Semua akun Owner dan Super admin. Akun baru dibuat dari aplikasi HP atau oleh Super admin di sini."
    subtitle-short="Semua akun Owner dan Super admin."
    inline
  >
    <AppButton @click="adding = true">
      <span>Tambah<span class="max-lg:sr-only"> pengguna</span></span>
    </AppButton>
  </PageHeader>

  <DataTable
    caption="Pengguna"
    :loading="loading"
    :skeleton="showSkeleton && !data"
    :rows="6"
    :error="error"
    :empty="!data?.items.length"
    @retry="reload"
  >
    <template #filters>
      <AppTabs v-model="tab" label="Status akun" :tabs="statusTabs" />
      <SearchBox
        v-model="search"
        label="Cari pengguna"
        placeholder="Cari nama, email, atau usaha"
      />
    </template>
    <template #head>
      <tr class="h-11 text-left">
        <th scope="col" class="px-page font-normal">Pengguna</th>
        <th scope="col" class="px-md font-normal">Role</th>
        <th scope="col" class="px-md font-normal">Usaha</th>
        <th scope="col" class="px-md font-normal">Status</th>
        <th scope="col" class="px-md font-normal">Terakhir login</th>
        <th scope="col" class="px-page text-right font-normal">Aksi</th>
      </tr>
    </template>
    <template #skeleton><TableSkeletonRow /></template>
    <UserRow
      v-for="u in data?.items"
      :key="u.id"
      :user="u"
      :is-self="u.id === auth.user?.id"
      @toggle="toggle(u, !u.isActive)"
      @reset="resetPassword(u)"
    />
    <template #empty>
      <EmptyState title="Tidak ada pengguna yang cocok" description="Coba kata atau tab lain." />
    </template>
    <template v-if="data" #footer>
      <Pagination
        :page="page"
        :page-size="data?.pageSize ?? 6"
        :total="data?.totalCount ?? 0"
        noun="pengguna"
        :loading="loading"
        @change="(p) => (page = p)"
      />
    </template>
  </DataTable>

  <UserFormDrawer v-if="adding" @close="adding = false" @saved="saved" />
</template>
