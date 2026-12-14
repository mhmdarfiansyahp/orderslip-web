<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber, longDate, stamp } from '@/core/utils/format'
import { countsAsQty, totalQty } from '@/core/utils/slip-rules'
import type { Slip } from '@/types/slip'

const props = defineProps<{ slip: Slip }>()
// Dihitung di sini: totalQty dari API masih ikut menghitung potongan (aturan lama).
const qty = computed(() => totalQty(props.slip.lines))
const money = (n: number) => `${n < 0 ? '−' : ''}${formatNumber(Math.abs(n))}`
const printed = computed(() => stamp(props.slip.printedAt ?? new Date()))
</script>

<!-- Nota selalu hitam di atas putih, bukan warna tema: sama dengan gambar WhatsApp. -->
<!-- Ukuran mengikuti lebar kotaknya (@lg), bukan layar, supaya PNG sama di HP dan laptop. -->
<template>
  <div class="print-area @container mx-auto w-full max-w-160 bg-white text-black">
    <article class="flex flex-col gap-5 p-4 text-label @lg:p-8">
      <header class="flex flex-wrap justify-between gap-lg">
        <div>
          <p class="text-stat font-bold">{{ slip.businessName }}</p>
          <p class="mt-1 whitespace-pre-line text-black/65">{{ slip.businessAddress }}</p>
        </div>
        <div class="ml-auto text-right">
          <p>Tanggal: {{ longDate(slip.slipDate) }}</p>
          <p>No: {{ slip.number }}</p>
          <p class="text-black/65">Kepada Yth.</p>
          <p class="text-body font-bold">{{ slip.contactName }}</p>
        </div>
      </header>
      <table
        class="w-full border-collapse [&_td]:pr-3 [&_td:last-child]:pr-0 [&_th]:pr-3 [&_th:last-child]:pr-0"
      >
        <thead class="border-y border-black text-left text-caption text-black/65 uppercase">
          <tr class="h-8">
            <th scope="col" class="w-7">No</th>
            <th scope="col" class="@lg:w-23">Banyaknya</th>
            <th scope="col">Nama item</th>
            <th scope="col" class="text-right">Harga</th>
            <th scope="col" class="text-right">Jumlah</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(line, i) in slip.lines"
            :key="line.id"
            class="border-b border-black/15 align-top last:border-b-0"
          >
            <td class="py-2.5">{{ i + 1 }}</td>
            <td class="py-2.5 whitespace-nowrap">
              <template v-if="countsAsQty(line)"
                >{{ formatNumber(line.quantity) }} {{ line.unitName }}</template
              >
            </td>
            <td class="py-2.5">
              {{ line.itemName }}
              <span v-if="line.note" class="block text-black/65 italic">{{ line.note }}</span>
            </td>
            <td class="py-2.5 text-right">{{ countsAsQty(line) ? money(line.price) : '' }}</td>
            <td class="py-2.5 text-right">{{ money(line.amount) }}</td>
          </tr>
        </tbody>
      </table>
      <div class="flex items-start justify-between gap-md border-t-2 border-black pt-3">
        <p class="text-body-small font-semibold">Total Qty: {{ formatNumber(qty) }}</p>
        <p class="text-right">
          <span class="block text-caption font-semibold text-black/65">TOTAL</span>
          <span class="text-page-title font-bold"
            >{{ slip.total < 0 ? '−' : '' }}Rp {{ formatNumber(Math.abs(slip.total)) }}</span
          >
        </p>
      </div>
      <div class="flex justify-between pt-2 text-center @lg:px-6">
        <p v-for="label in ['Tanda Terima', 'Hormat Kami']" :key="label" class="w-36">
          {{ label }}
          <span class="mt-14 block border-b border-black" />
        </p>
      </div>
      <footer class="flex flex-col items-center gap-1 pt-3 text-center">
        <p v-if="slip.footerText" class="font-semibold">{{ slip.footerText }}</p>
        <p class="text-caption text-black/65">{{ printed }}</p>
        <p class="text-caption text-black/65">Dibuat dengan OrderSlip</p>
      </footer>
    </article>
  </div>
</template>
