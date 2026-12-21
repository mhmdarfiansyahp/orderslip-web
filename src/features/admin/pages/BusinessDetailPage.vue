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
import { initials, lastSeen, longDate, monthName, rupiah } from '@/core/utils/format'
import { getAdminBusiness } from '@/services/admin.service'
import { modeLabel } from '../templates'

const id = String(useRoute().params.id)
const { data, error, loading, reload } = useAsync(() => getAdminBusiness(id))
const toggle = useUserActive(reload)

// Sama dengan badge pembayaran: Lunas atau Belum dibayar (DP dan Tempo ikut "Belum dibayar").
const paymentUsed = (statuses: string[]) =>
  [
    ...(statuses.some((x) => x !== 'Paid') ? ['Belum dibayar'] : []),
    ...(statuses.includes('Paid') ? ['Lunas'] : []),
  ].join(' / ')

/** "Naik 22% dari Oktober"; kosong bila bulan lalu belum ada nota. */
const trend = computed(() => {
  const b = data.value
  if (!b || b.prevMonthTotal <= 0) return undefined
  const prev = new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1)
  const from = monthName(prev.getFullYear(), prev.getMonth() + 1)
  const pct = Math.round(((b.monthTotal - b.prevMonthTotal) / b.prevMonthTotal) * 100)
  return pct === 0
    ? `Sama dengan ${from}`
    : `${pct > 0 ? 'Naik' : 'Turun'} ${Math.abs(pct)}% dari ${from}`
})

const info = computed(() => {
  const b = data.value
  if (!b) return []
  return [
    ['Alamat', b.address ?? '—'],
    ['Jenis usaha', b.businessType ?? '—'],
    ['Mode nota', b.modes.map(modeLabel).join(' / ') || '—'],
    [
      'Prefix nomor nota',
      `${b.slipPrefix} · terakhir ${b.slipPrefix}-${String(b.lastSlipNumber).padStart(4, '0')}`,
    ],
    ['Teks penutup', b.footerText ?? '—'],
    ['Status bayar dipakai', paymentUsed(b.paymentStatuses) || '—'],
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
      :subtitle="`${data.businessType ?? 'Usaha'} · Terdaftar ${longDate(data.createdAt)} · Terakhir aktif ${data.lastActiveAt ? lastSeen(data.lastActiveAt).replace(/^H/, 'h').replace(/^K/, 'k') : '—'}`"
    >
      <template #avatar>
        <span
          class="grid size-12 shrink-0 place-items-center rounded-control bg-primary-soft font-semibold text-primary-dark"
          aria-hidden="true"
          >{{ initials(data.name) }}</span
        >
      </template>
      <template #badge>
        <StatusBadge
          :label="data.isActive ? 'Aktif' : 'Tidak aktif'"
          :tone="data.isActive ? 'success' : 'neutral'"
        />
      </template>
    </PageHeader>
    <div class="grid gap-lg grid-cols-2 md:grid-cols-4">
      <StatCard
        compact
        label="Jumlah nota"
        :value="`${data.slipCount} nota`"
        :note="`${data.monthSlipCount} nota bulan ini`"
      />
      <StatCard
        compact
        label="Total nota bulan ini"
        :value="rupiah(data.monthTotal)"
        :note="trend"
      />
      <StatCard
        compact
        label="Belum dibayar"
        :value="rupiah(data.unpaidTotal)"
        :note="`${data.unpaidCount} nota`"
      />
      <StatCard
        compact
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
        <div class="flex items-center gap-md">
          <span
            class="grid size-9 shrink-0 place-items-center rounded-pill bg-muted text-caption font-semibold text-text-strong"
            aria-hidden="true"
            >{{ initials(data.ownerName) }}</span
          >
          <div>
            <p class="font-semibold">{{ data.ownerName }}</p>
            <p class="text-label text-text-secondary">{{ data.ownerEmail }}</p>
          </div>
        </div>
        <div class="flex items-center justify-between text-label">
          <span class="text-text-secondary">Role</span>
          <span class="font-semibold">Owner</span>
        </div>
        <div class="flex items-center justify-between text-label">
          <span class="text-text-secondary">Terakhir login</span>
          <span class="font-semibold">{{
            data.ownerLastLoginAt ? lastSeen(data.ownerLastLoginAt) : '—'
          }}</span>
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
