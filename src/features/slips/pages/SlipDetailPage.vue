<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ChevronLeft } from 'lucide-vue-next'
import PageHeader from '@/components/layout/PageHeader.vue'
import AppButton from '@/components/ui/AppButton.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import PaymentBadge from '@/components/ui/PaymentBadge.vue'
import { alertError, alertSuccess, confirmDanger } from '@/composables/useAlert'
import { useAsync } from '@/composables/useAsync'
import { useMarkPaid } from '@/composables/useMarkPaid'
import { errorMessage, errorStatus } from '@/core/api/api-error'
import { dateTime, formatNumber, longDate, rupiah } from '@/core/utils/format'
import { formatWhatsApp, totalQty } from '@/core/utils/slip-rules'
import { getContact } from '@/services/contact.service'
import { deleteSlip, getSlip } from '@/services/slip.service'
import NotaView from '../components/NotaView.vue'

const route = useRoute()
const router = useRouter()
const id = String(route.params.id)

const { data, error, loading, reload } = useAsync(async () => {
  try {
    const slip = await getSlip(id)
    // Nomor WhatsApp hanya pelengkap; kontak yang sudah dihapus tidak menggagalkan halaman.
    const contact = slip.contactId ? await getContact(slip.contactId).catch(() => null) : null
    return { slip, whatsApp: contact?.whatsAppNumber }
  } catch (e) {
    if (errorStatus(e) === 404)
      await router.replace({ name: 'not-found', params: { pathMatch: ['slips', id] } })
    throw e
  }
})
const slip = computed(() => data.value?.slip)
const { busyId, pay, unpay } = useMarkPaid(reload)
const print = () => window.print()
// Kembali lewat riwayat browser supaya filter dan halaman tetap.
const back = () => (history.state?.back ? router.back() : router.push('/slips'))

const deleting = ref(false)
async function remove() {
  const number = slip.value!.number
  const ok = await confirmDanger(
    `Hapus nota ${number}?`,
    'Nota dihapus dari riwayat dan ringkasan. Tindakan ini tidak bisa dibatalkan.',
    'Ya, hapus nota',
  )
  if (!ok) return
  deleting.value = true
  try {
    await deleteSlip(id)
    await router.replace('/slips')
    alertSuccess(`${number} dihapus`)
  } catch (e) {
    alertError(errorMessage(e))
  } finally {
    deleting.value = false
  }
}
const card = 'rounded-card border border-border bg-surface p-page'
</script>

<template>
  <button
    type="button"
    class="mb-md inline-flex min-h-11 cursor-pointer items-center gap-xs font-semibold text-primary print:hidden"
    @click="back"
  >
    <ChevronLeft class="size-5" aria-hidden="true" />Riwayat Nota
  </button>

  <template v-if="slip">
    <PageHeader
      :title="`Nota ${slip.number}`"
      :subtitle="`Kepada Yth. ${slip.contactName} · ${longDate(slip.slipDate)}`"
    >
      <template #badge><PaymentBadge :status="slip.paymentStatus" /></template>
      <AppButton variant="outline" @click="print">Cetak</AppButton>
      <!-- shortcut: tombol "Unduh gambar" (PNG 1080 px) belum ada, butuh pustaka gambar. -->
      <AppButton v-if="slip.paymentStatus !== 'Paid'" :loading="busyId === id" @click="pay(slip)">
        Tandai lunas
      </AppButton>
      <AppButton v-else variant="outline" :loading="busyId === id" @click="unpay(slip)">
        Batalkan lunas
      </AppButton>
    </PageHeader>

    <!-- Di HP tombol aksi di atas pratinjau (urutan DOM), info di bawah. -->
    <div class="grid items-start gap-page xl:grid-cols-[1fr_340px]">
      <section :class="card" class="bg-background max-md:p-sm">
        <p class="mb-lg text-center text-label text-text-secondary">
          Pratinjau nota, sama seperti gambar yang dikirim ke WhatsApp
        </p>
        <NotaView :slip="slip" />
      </section>
      <div class="flex flex-col gap-lg">
        <section :class="card">
          <h2 class="text-section-title font-semibold">Info nota</h2>
          <dl
            class="mt-lg flex flex-col gap-md [&_dt]:text-label [&_dt]:text-text-secondary [&_dd]:font-semibold"
          >
            <div>
              <dt>Tanggal pesanan</dt>
              <dd>{{ longDate(slip.slipDate) }}</dd>
            </div>
            <div v-if="slip.printedAt">
              <dt>Dicetak</dt>
              <dd>{{ dateTime(slip.printedAt) }}</dd>
            </div>
            <div v-if="slip.paidAt">
              <dt>Dibayar</dt>
              <dd>{{ dateTime(slip.paidAt) }}</dd>
            </div>
            <div>
              <dt>Kepada Yth.</dt>
              <dd>{{ slip.contactName }}</dd>
              <dd v-if="data?.whatsApp" class="!font-normal text-text-secondary">
                WhatsApp {{ formatWhatsApp(data.whatsApp) }}
              </dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd><PaymentBadge :status="slip.paymentStatus" /></dd>
            </div>
          </dl>
          <div class="mt-lg flex justify-between border-t border-border pt-lg">
            <span class="text-text-secondary">Total Qty</span>
            <span class="font-semibold"
              >{{ formatNumber(totalQty(slip.lines)) }} · {{ slip.lines.length }} baris</span
            >
          </div>
          <div class="mt-md flex items-center justify-between">
            <span class="text-text-secondary">Total</span>
            <span class="text-total-amount font-bold">{{ rupiah(slip.total) }}</span>
          </div>
        </section>
        <section :class="card">
          <h2 class="text-tile-title font-semibold">Hapus nota</h2>
          <p class="mt-xs mb-lg text-label text-text-secondary">
            Nota dihapus dari riwayat dan ringkasan. Tindakan ini tidak bisa dibatalkan.
          </p>
          <AppButton variant="danger-outline" :loading="deleting" @click="remove"
            >Hapus nota</AppButton
          >
        </section>
      </div>
    </div>
  </template>
  <EmptyState v-else-if="error && !loading" title="Gagal memuat nota" :description="error">
    <AppButton @click="reload">Coba lagi</AppButton>
  </EmptyState>
  <div
    v-else
    class="h-120 animate-pulse rounded-card bg-muted"
    aria-label="Memuat nota"
    aria-busy="true"
  />
</template>
