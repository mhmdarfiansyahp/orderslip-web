<script setup lang="ts">
import SkeletonCard from './SkeletonCard.vue'

const bar = 'h-3 rounded-pill bg-border'
</script>

<!-- Enam kolom: dua kolom awal, tiga kolom tengah, lencana, aksi. Dipakai daftar Barang. Di bawah lg jadi kartu. -->
<template>
  <tr
    class="h-row animate-pulse border-b border-border max-lg:block max-lg:h-auto max-lg:rounded-card max-lg:border max-lg:bg-surface max-lg:p-lg"
    aria-hidden="true"
  >
    <td class="hidden p-0 max-lg:block"><SkeletonCard /></td>
    <td class="px-page max-lg:hidden"><div :class="bar" class="w-18" /></td>
    <td class="px-md max-lg:hidden"><div :class="bar" class="w-full max-w-34" /></td>
    <td class="px-md max-lg:hidden"><div :class="bar" class="w-full max-w-40" /></td>
    <td class="px-md max-lg:hidden"><div :class="bar" class="ml-auto w-full max-w-25" /></td>
    <td class="px-md max-lg:hidden"><div class="h-6 w-24 rounded-pill bg-border" /></td>
    <td class="px-page max-lg:hidden">
      <div class="ml-auto h-control w-full rounded-control bg-muted lg:max-w-35" />
    </td>
  </tr>
</template>
