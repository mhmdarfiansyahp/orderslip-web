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
  downloading?: boolean
}>()
defineEmits<{ pay: []; download: [] }>()

const router = useRouter()
const open = () => router.push(`/slips/${props.slip.id}`)
</script>

<!-- Baris tabel di md ke atas, kartu (SlipCard) di bawahnya. -->
<template>
  <tr
    tabindex="0"
    class="h-row cursor-pointer border-b border-border hover:bg-background focus-visible:ring-inset max-lg:grid max-lg:h-auto max-lg:grid-cols-2 max-lg:items-center max-lg:gap-xs max-lg:rounded-card max-lg:border max-lg:bg-surface max-lg:p-lg"
    @click="open"
    @keydown.enter.self="open"
  >
    <td class="px-page font-semibold whitespace-nowrap xl:pr-sm max-lg:order-1 max-lg:p-0">
      {{ slip.number }}
    </td>
    <td class="px-sm whitespace-nowrap text-text-secondary max-lg:order-4 max-lg:p-0">
      <span class="max-xl:hidden">{{ longDate(slip.slipDate) }}</span>
      <span class="max-lg:text-label xl:hidden">{{ shortDate(slip.slipDate) }}</span>
    </td>
    <td class="px-sm max-lg:order-3 max-lg:col-span-2 max-lg:p-0">{{ slip.contactName }}</td>
    <td class="px-sm text-right font-semibold whitespace-nowrap max-lg:order-5 max-lg:p-0">
      {{ rupiah(slip.total) }}
    </td>
    <td class="px-sm max-lg:order-2 max-lg:justify-self-end max-lg:p-0">
      <PaymentBadge :status="slip.paymentStatus" />
    </td>
    <td
      class="px-page py-sm xl:pl-sm max-lg:order-6 max-lg:col-span-2 max-lg:p-0"
      @click.stop
      @keydown.enter.stop
    >
      <AppButton
        v-if="slip.paymentStatus !== 'Paid'"
        variant="outline"
        class="w-35 max-lg:w-full"
        :loading="busy"
        @click="$emit('pay')"
      >
        Tandai lunas
      </AppButton>
      <!-- Nota lunas: unduh gambar di layar lebar, lihat detail di HP. -->
      <template v-else>
        <AppButton
          variant="outline"
          class="w-35 max-lg:hidden"
          :loading="downloading"
          @click="$emit('download')"
        >
          Unduh gambar
        </AppButton>
        <AppButton variant="outline" class="w-full lg:hidden" :to="`/slips/${slip.id}`">
          Lihat detail
        </AppButton>
      </template>
    </td>
  </tr>
</template>
