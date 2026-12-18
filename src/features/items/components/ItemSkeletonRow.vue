<script setup lang="ts">
const bar = 'h-3 rounded-pill bg-border'
</script>

<!-- Kolomnya sama dengan ItemRow. Di bawah lg jadi kartu. -->
<template>
  <tr
    class="h-row animate-pulse border-b border-border max-lg:grid max-lg:h-auto max-lg:grid-cols-[1fr_auto] max-lg:items-center max-lg:gap-md max-lg:rounded-card max-lg:border max-lg:bg-surface max-lg:p-lg"
    aria-hidden="true"
  >
    <td class="px-page max-lg:hidden"><div :class="bar" class="w-18" /></td>
    <td class="px-md max-lg:p-0"><div :class="bar" class="w-full max-w-34" /></td>
    <td class="px-md max-lg:hidden"><div :class="bar" class="w-full max-w-40" /></td>
    <td class="px-md max-lg:hidden"><div :class="bar" class="ml-auto w-full max-w-25" /></td>
    <td class="px-md max-lg:p-0"><div class="h-6 w-24 rounded-pill bg-border" /></td>
    <td class="px-page max-lg:col-span-2 max-lg:p-0">
      <div class="ml-auto h-control w-full rounded-control bg-muted max-lg:h-11 lg:max-w-35" />
    </td>
  </tr>
</template>
