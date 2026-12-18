<script setup lang="ts">
const bar = 'h-3 rounded-pill bg-border'
</script>

<!-- Isi kartu skeleton di bawah lg: tiga baris teks, garis, satu baris pendek (aksi). -->
<template>
  <div class="flex flex-col gap-sm" aria-hidden="true">
    <div :class="bar" class="w-20" />
    <div :class="bar" class="w-3/4 max-w-60" />
    <div :class="bar" class="w-1/2 max-w-40" />
    <div class="my-sm border-t border-border" />
    <div :class="bar" class="w-14" />
  </div>
</template>
