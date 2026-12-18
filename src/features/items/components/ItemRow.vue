<script setup lang="ts">
import { ChevronDown, ChevronUp, Pencil, Trash2 } from 'lucide-vue-next'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { rupiah } from '@/core/utils/format'
import type { Item } from '@/types/item'

defineProps<{ item: Item; position: number; canUp: boolean; canDown: boolean }>()
defineEmits<{ move: [step: -1 | 1]; edit: []; remove: [] }>()
const arrow =
  'grid size-11 lg:size-9 cursor-pointer place-items-center rounded-control border border-border disabled:cursor-not-allowed disabled:opacity-40'
const action = 'inline-flex min-h-11 cursor-pointer items-center gap-sm px-xs font-semibold'
</script>

<template>
  <tr
    class="h-row border-b border-border max-lg:grid max-lg:h-auto max-lg:grid-cols-[1fr_auto] max-lg:items-center max-lg:gap-xs max-lg:rounded-card max-lg:border max-lg:bg-surface max-lg:p-lg"
  >
    <td class="px-page max-lg:hidden">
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
    <td class="px-md font-semibold max-lg:p-0">
      <span class="mr-sm text-text-secondary lg:hidden">{{ position }}</span
      >{{ item.name }}
      <span class="mt-xs block font-normal text-text-secondary lg:hidden">
        {{ item.unitName }} · {{ item.price ? rupiah(item.price) : 'Diisi saat nota' }}
      </span>
    </td>
    <td class="px-md text-text-secondary max-lg:hidden">{{ item.unitName }}</td>
    <td
      class="px-md text-right whitespace-nowrap max-lg:hidden"
      :class="item.price ? 'font-semibold' : 'text-text-secondary'"
    >
      {{ item.price ? rupiah(item.price) : 'Diisi saat nota' }}
    </td>
    <td class="px-md max-lg:self-start max-lg:p-0">
      <StatusBadge
        :label="item.isActive ? 'Aktif' : 'Nonaktif'"
        :tone="item.isActive ? 'success' : 'neutral'"
      />
    </td>
    <td class="px-page text-right whitespace-nowrap max-lg:col-span-2 max-lg:p-0">
      <div class="flex justify-end gap-sm max-lg:justify-start max-lg:gap-xl">
        <button
          type="button"
          :class="action"
          class="text-primary"
          :aria-label="`Ubah ${item.name}`"
          @click="$emit('edit')"
        >
          <Pencil class="size-4.5" aria-hidden="true" />Ubah
        </button>
        <button
          type="button"
          :class="action"
          class="text-danger"
          :aria-label="`Hapus ${item.name}`"
          @click="$emit('remove')"
        >
          <Trash2 class="size-4.5" aria-hidden="true" />Hapus
        </button>
      </div>
    </td>
  </tr>
</template>
