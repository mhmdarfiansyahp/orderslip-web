<script setup lang="ts">
const bar = 'h-3 rounded-pill bg-border'
</script>

<!-- Kolomnya sama dengan SlipRow. Di bawah lg jadi kartu. -->
<template>
  <tr
    class="h-row animate-pulse border-b border-border max-lg:grid max-lg:h-auto max-lg:grid-cols-2 max-lg:gap-md max-lg:rounded-card max-lg:border max-lg:bg-surface max-lg:p-lg"
    aria-hidden="true"
  >
    <td class="px-page xl:pr-sm max-lg:p-0"><div :class="bar" class="w-18" /></td>
    <td class="px-sm max-lg:order-3 max-lg:self-center max-lg:p-0">
      <div :class="bar" class="w-full max-w-34" />
    </td>
    <td class="px-sm max-lg:order-2 max-lg:col-span-2 max-lg:p-0">
      <div :class="bar" class="w-full max-w-40" />
    </td>
    <td class="px-sm max-lg:order-3 max-lg:self-center max-lg:p-0">
      <div :class="bar" class="ml-auto w-full max-w-25" />
    </td>
    <td class="px-sm max-lg:order-1 max-lg:p-0">
      <div class="h-6 w-24 rounded-pill bg-border max-lg:ml-auto" />
    </td>
    <td class="px-page xl:pl-sm max-lg:order-4 max-lg:col-span-2 max-lg:p-0">
      <div class="h-control w-full rounded-control bg-muted max-lg:h-11 lg:max-w-35" />
    </td>
  </tr>
</template>
