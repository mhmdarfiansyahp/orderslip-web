<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ChevronLeft } from 'lucide-vue-next'
import PageHeader from '@/components/layout/PageHeader.vue'
import AppButton from '@/components/ui/AppButton.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import StatCard from '@/components/ui/StatCard.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { useAsync } from '@/composables/useAsync'
import { useUserActive } from '@/composables/useUserActive'
import { dateTime, longDate, rupiah } from '@/core/utils/format'
import { getAdminBusiness } from '@/services/admin.service'

const id = String(useRoute().params.id)
const { data, error, loading, reload } = useAsync(() => getAdminBusiness(id))
const toggle = useUserActive(reload)

const info = computed(() => {
  const b = data.value
  if (!b) return []
  return [
    ['Alamat', b.address ?? '—'],
    ['Jenis usaha', b.businessType ?? '—'],
    ['Prefix nomor nota', `${b.slipPrefix} · terakhir ke-${b.lastSlipNumber}`],
    ['Teks penutup', b.footerText ?? '—'],
  ]
})
const card = 'rounded-card border border-border bg-surface p-page'
</script>

<template>
  <RouterLink
    to="/admin/businesses"
    class="mb-md inline-flex min-h-11 items-center gap-xs font-semibold text-primary"
  >
    <ChevronLeft class="size-5" aria-hidden="true" />Daftar Usaha
  </RouterLink>

  <template v-if="data">
    <PageHeader
      :title="data.name"
      :subtitle="`${data.businessType ?? 'Usaha'} · Terdaftar ${longDate(data.createdAt)} · Terakhir aktif ${data.lastActiveAt ? dateTime(data.lastActiveAt) : '—'}`"
    >
      <template #badge>
        <StatusBadge
          :label="data.isActive ? 'Aktif' : 'Tidak aktif'"
          :tone="data.isActive ? 'success' : 'neutral'"
        />
      </template>
    </PageHeader>
    <div class="grid gap-lg max-md:grid-cols-2 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Jumlah nota"
        :value="`${data.slipCount} nota`"
        :note="`${data.monthSlipCount} nota bulan ini`"
      />
      <StatCard label="Total nota bulan ini" :value="rupiah(data.monthTotal)" />
      <StatCard
        label="Belum dibayar"
        :value="rupiah(data.unpaidTotal)"
        :note="`${data.unpaidCount} nota`"
      />
      <StatCard
        label="Data master"
        :value="`${data.itemCount} barang`"
        :note="`${data.contactCount} kontak`"
      />
    </div>
    <div class="mt-page grid items-start gap-lg xl:grid-cols-[1fr_360px]">
      <section :class="card">
        <h2 class="text-section-title font-semibold">Info usaha</h2>
        <dl class="mt-lg grid gap-lg md:grid-cols-2">
          <div v-for="[term, value] in info" :key="term">
            <dt class="text-label text-text-secondary">{{ term }}</dt>
            <dd class="font-semibold">{{ value }}</dd>
          </div>
        </dl>
        <p class="mt-lg rounded-control bg-background p-md text-label text-text-secondary">
          Super admin hanya melihat data ini. Perubahan kop, barang, dan kontak dilakukan oleh
          pemilik usaha.
        </p>
      </section>
      <section :class="card" class="flex flex-col gap-md">
        <h2 class="text-section-title font-semibold">Pemilik</h2>
        <div>
          <p class="font-semibold">{{ data.ownerName }}</p>
          <p class="text-label text-text-secondary">{{ data.ownerEmail }}</p>
        </div>
        <AppButton variant="outline" to="/admin/users">Lihat di Daftar Pengguna</AppButton>
        <AppButton
          :variant="data.ownerIsActive ? 'danger-outline' : 'outline'"
          @click="toggle({ id: data.ownerId, name: data.ownerName }, !data.ownerIsActive)"
        >
          {{ data.ownerIsActive ? 'Nonaktifkan akun' : 'Aktifkan akun' }}
        </AppButton>
      </section>
    </div>
  </template>
  <EmptyState v-else-if="error && !loading" title="Gagal memuat usaha" :description="error">
    <AppButton @click="reload">Coba lagi</AppButton>
  </EmptyState>
  <div
    v-else
    class="h-120 animate-pulse rounded-card bg-muted"
    aria-busy="true"
    aria-label="Memuat usaha"
  />
</template>
