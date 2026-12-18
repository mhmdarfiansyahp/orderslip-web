<script setup lang="ts">
import SkeletonCard from '@/components/ui/SkeletonCard.vue'

const bar = 'h-3 rounded-pill bg-border'
</script>

<!-- Lima kolom, sama dengan ContactRow. Di bawah lg jadi kartu. -->
<template>
  <tr
    class="h-16 animate-pulse border-b border-border max-lg:block max-lg:h-auto max-lg:rounded-card max-lg:border max-lg:bg-surface max-lg:p-lg"
    aria-hidden="true"
  >
    <td class="hidden p-0 max-lg:block"><SkeletonCard /></td>
    <td class="px-page max-lg:hidden">
      <div class="flex items-center gap-lg">
        <div :class="bar" class="w-13" />
        <div :class="bar" class="w-25" />
      </div>
    </td>
    <td colspan="2" class="px-md max-lg:hidden"><div :class="bar" class="w-full max-w-40" /></td>
    <td class="px-md max-lg:hidden"><div :class="bar" class="ml-auto w-25" /></td>
    <td class="px-page max-lg:hidden">
      <div class="flex items-center justify-end gap-lg">
        <div class="h-6 w-24 rounded-pill bg-border" />
        <div class="h-control w-35 rounded-control bg-muted" />
      </div>
    </td>
  </tr>
</template>
