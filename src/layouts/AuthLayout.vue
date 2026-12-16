<script setup lang="ts">
import { Check } from 'lucide-vue-next'

const benefits = [
  'Ringkasan belanja dan nota yang belum dibayar',
  'Riwayat nota, tandai lunas, dan unduh gambar nota',
  'Atur barang, kontak, dan profil usaha',
]
</script>

<template>
  <div class="grid min-h-dvh lg:grid-cols-[4fr_5fr]">
    <aside class="hidden flex-col justify-end gap-page bg-primary p-16 text-on-primary lg:flex">
      <h2 class="max-w-128 text-[40px] leading-12 font-bold">
        Pantau nota dan belanja usaha dari laptop.
      </h2>
      <p class="max-w-128 text-tile-title">
        Lihat ringkasan, cek nota yang belum dibayar, dan atur data usaha. Membuat dan mengirim nota
        tetap lewat aplikasi OrderSlip di HP.
      </p>
      <ul class="flex flex-col gap-lg">
        <li
          v-for="b in benefits"
          :key="b"
          class="flex items-center gap-md text-tile-title font-semibold"
        >
          <span class="grid size-8 shrink-0 place-items-center rounded-pill bg-on-primary/20">
            <Check class="size-4" aria-hidden="true" />
          </span>
          {{ b }}
        </li>
      </ul>
      <p class="mt-main text-label">© 2026 OrderSlip</p>
    </aside>
    <main class="flex items-center justify-center p-lg max-md:items-start max-md:pt-14">
      <slot />
    </main>
  </div>
</template>
