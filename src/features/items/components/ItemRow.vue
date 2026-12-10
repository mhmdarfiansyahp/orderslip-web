<script setup lang="ts">
import { ChevronDown, ChevronUp } from 'lucide-vue-next'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { rupiah } from '@/core/utils/format'
import type { Item } from '@/types/item'

defineProps<{ item: Item; position: number; canUp: boolean; canDown: boolean }>()
defineEmits<{ move: [step: -1 | 1]; edit: []; remove: [] }>()
const arrow =
  'grid size-11 lg:size-9 cursor-pointer place-items-center rounded-control border border-border disabled:cursor-not-allowed disabled:opacity-40'
const action = 'inline-flex min-h-11 cursor-pointer items-center px-xs font-semibold'
</script>

<template>
  <tr
    class="h-row border-b border-border max-md:grid max-md:h-auto max-md:grid-cols-[1fr_auto] max-md:items-center max-md:gap-xs max-md:rounded-card max-md:border max-md:bg-surface max-md:p-lg"
  >
    <td class="px-page max-md:order-5 max-md:col-span-2 max-md:p-0">
      <div class="flex items-center gap-sm">
        <span class="w-8 font-semibold">{{ position }}</span>
        <button
          type="button"
          :class="arrow"
          :disabled="!canUp"
          :aria-label="`Naikkan ${item.name}`"
          @click="$emit('move', -1)"
        >
          <ChevronUp class="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          :class="arrow"
          :disabled="!canDown"
          :aria-label="`Turunkan ${item.name}`"
          @click="$emit('move', 1)"
        >
          <ChevronDown class="size-5" aria-hidden="true" />
        </button>
      </div>
    </td>
    <td class="px-md font-semibold max-md:order-1 max-md:p-0">{{ item.name }}</td>
    <td class="px-md text-text-secondary max-md:order-3 max-md:p-0">
      <span class="md:hidden">per </span>{{ item.unitName }}
    </td>
    <td
      class="px-md text-right whitespace-nowrap max-md:order-4 max-md:p-0"
      :class="item.price ? 'font-semibold' : 'text-text-secondary'"
    >
      {{ item.price ? rupiah(item.price) : 'Diisi saat nota' }}
    </td>
    <td class="px-md max-md:order-2 max-md:p-0">
      <StatusBadge
        :label="item.isActive ? 'Aktif' : 'Nonaktif'"
        :tone="item.isActive ? 'success' : 'neutral'"
      />
    </td>
    <td class="px-page text-right whitespace-nowrap max-md:order-6 max-md:col-span-2 max-md:p-0">
      <div class="flex justify-end gap-xl">
        <button
          type="button"
          :class="action"
          class="text-primary"
          :aria-label="`Ubah ${item.name}`"
          @click="$emit('edit')"
        >
          Ubah
        </button>
        <button
          type="button"
          :class="action"
          class="text-danger"
          :aria-label="`Hapus ${item.name}`"
          @click="$emit('remove')"
        >
          Hapus
        </button>
      </div>
    </td>
  </tr>
</template>
