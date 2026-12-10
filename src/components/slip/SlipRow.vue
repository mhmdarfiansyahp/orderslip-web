<script setup lang="ts">
import { useRouter } from 'vue-router'
import AppButton from '@/components/ui/AppButton.vue'
import PaymentBadge from '@/components/ui/PaymentBadge.vue'
import { longDate, rupiah, shortDate } from '@/core/utils/format'
import type { PaymentStatus } from '@/types/enums'

const props = defineProps<{
  slip: {
    id: string
    number: string
    slipDate: string
    contactName: string
    total: number
    paymentStatus: PaymentStatus
  }
  busy: boolean
}>()
defineEmits<{ pay: [] }>()

const router = useRouter()
const open = () => router.push(`/slips/${props.slip.id}`)
</script>

<!-- Baris tabel di md ke atas, kartu (SlipCard) di bawahnya. -->
<template>
  <tr
    tabindex="0"
    class="h-row cursor-pointer border-b border-border hover:bg-background focus-visible:ring-inset max-md:grid max-md:h-auto max-md:grid-cols-2 max-md:items-center max-md:gap-xs max-md:rounded-card max-md:border max-md:bg-surface max-md:p-lg"
    @click="open"
    @keydown.enter.self="open"
  >
    <td class="px-page font-semibold max-md:order-1 max-md:p-0">{{ slip.number }}</td>
    <td class="px-md text-text-secondary max-md:order-4 max-md:p-0">
      <span class="max-md:hidden">{{ longDate(slip.slipDate) }}</span>
      <span class="text-label md:hidden">{{ shortDate(slip.slipDate) }}</span>
    </td>
    <td class="px-md max-md:order-3 max-md:col-span-2 max-md:p-0">{{ slip.contactName }}</td>
    <td class="px-md text-right font-semibold whitespace-nowrap max-md:order-5 max-md:p-0">
      {{ rupiah(slip.total) }}
    </td>
    <td class="px-md max-md:order-2 max-md:justify-self-end max-md:p-0">
      <PaymentBadge :status="slip.paymentStatus" />
    </td>
    <td
      class="px-page py-sm max-md:order-6 max-md:col-span-2 max-md:p-0"
      @click.stop
      @keydown.enter.stop
    >
      <AppButton
        v-if="slip.paymentStatus !== 'Paid'"
        variant="outline"
        class="w-36 max-md:w-full"
        :loading="busy"
        @click="$emit('pay')"
      >
        Tandai lunas
      </AppButton>
      <!-- shortcut: desain memakai "Unduh gambar" di sini, tambah saat ekspor PNG dibuat. -->
      <AppButton v-else variant="outline" class="w-36 max-md:w-full" :to="`/slips/${slip.id}`">
        Lihat detail
      </AppButton>
    </td>
  </tr>
</template>
