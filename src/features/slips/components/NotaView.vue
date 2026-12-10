<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber, longDate } from '@/core/utils/format'
import { countsAsQty, totalQty } from '@/core/utils/slip-rules'
import type { Slip } from '@/types/slip'

const props = defineProps<{ slip: Slip }>()
// Dihitung di sini: totalQty dari API masih ikut menghitung potongan (aturan lama).
const qty = computed(() => totalQty(props.slip.lines))
const money = (n: number) => `${n < 0 ? '−' : ''}${formatNumber(Math.abs(n))}`
const printed = computed(() => new Date(props.slip.printedAt ?? Date.now()).toLocaleString('id-ID'))
</script>

<!-- Nota selalu hitam di atas putih, bukan warna tema: sama dengan gambar WhatsApp. -->
<template>
  <article
    class="print-area mx-auto w-full max-w-160 bg-white p-lg text-body-small text-black md:p-main"
  >
    <header class="flex flex-wrap justify-between gap-lg">
      <div>
        <p class="text-stat font-bold">{{ slip.businessName }}</p>
        <p class="text-label whitespace-pre-line">{{ slip.businessAddress }}</p>
      </div>
      <div class="text-right">
        <p>Tanggal: {{ longDate(slip.slipDate) }}</p>
        <p>No: {{ slip.number }}</p>
        <p>Kepada Yth.</p>
        <p class="text-tile-title font-bold">{{ slip.contactName }}</p>
      </div>
    </header>
    <table class="mt-page w-full border-collapse">
      <thead class="border border-black text-left text-caption uppercase">
        <tr class="h-8">
          <th scope="col" class="w-8 px-xs">No</th>
          <th scope="col" class="px-xs">Banyaknya</th>
          <th scope="col" class="px-xs">Nama item</th>
          <th scope="col" class="px-xs text-right">Harga</th>
          <th scope="col" class="px-xs text-right">Jumlah</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(line, i) in slip.lines"
          :key="line.id"
          class="border-b border-black/15 align-top"
        >
          <td class="px-xs py-sm">{{ i + 1 }}</td>
          <td class="px-xs py-sm whitespace-nowrap">
            <template v-if="countsAsQty(line)"
              >{{ formatNumber(line.quantity) }} {{ line.unitName }}</template
            >
          </td>
          <td class="px-xs py-sm">
            {{ line.itemName }}
            <span v-if="line.note" class="block text-label opacity-70">{{ line.note }}</span>
          </td>
          <td class="px-xs py-sm text-right">{{ countsAsQty(line) ? money(line.price) : '' }}</td>
          <td class="px-xs py-sm text-right">{{ money(line.amount) }}</td>
        </tr>
      </tbody>
    </table>
    <div class="mt-page flex items-end justify-between border border-black p-sm">
      <p class="font-semibold">Total Qty: {{ formatNumber(qty) }}</p>
      <p class="text-right">
        <span class="block text-caption">TOTAL</span>
        <span class="text-page-title font-bold"
          >{{ slip.total < 0 ? '−' : '' }}Rp {{ formatNumber(Math.abs(slip.total)) }}</span
        >
      </p>
    </div>
    <div class="mt-page grid grid-cols-2 gap-main text-center">
      <p class="h-24 border-b border-black">Tanda Terima</p>
      <p class="h-24 border-b border-black">Hormat Kami</p>
    </div>
    <footer class="mt-main text-center text-caption">
      <p v-if="slip.footerText" class="text-body-small font-semibold">{{ slip.footerText }}</p>
      <p>{{ printed }}</p>
      <p>Dibuat dengan OrderSlip</p>
    </footer>
  </article>
</template>
