<script setup lang="ts">
import { Pencil, Star, Trash2 } from 'lucide-vue-next'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { initials, rupiah } from '@/core/utils/format'
import { formatWhatsApp } from '@/core/utils/slip-rules'
import type { Contact } from '@/types/contact'

defineProps<{ contact: Contact; debt?: { total: number; unpaid: number; all: number } }>()
defineEmits<{ makeDefault: []; edit: []; remove: [] }>()
const action = 'inline-flex min-h-11 cursor-pointer items-center gap-sm px-xs font-semibold'
</script>

<template>
  <tr
    class="h-16 border-b border-border max-lg:flex max-lg:h-auto max-lg:flex-col max-lg:gap-xs max-lg:rounded-card max-lg:border max-lg:bg-surface max-lg:p-lg"
  >
    <td class="px-page py-sm max-lg:p-0">
      <div class="flex items-center gap-md">
        <span
          class="grid size-9 shrink-0 place-items-center rounded-pill bg-primary-soft text-caption font-semibold text-primary-dark"
          aria-hidden="true"
        >
          {{ initials(contact.name) }}
        </span>
        <div>
          <p class="flex flex-wrap items-center gap-sm font-semibold">
            {{ contact.name }}<StatusBadge v-if="contact.isDefault" label="Default" tone="info" />
          </p>
          <p class="text-label text-text-secondary">{{ contact.address }}</p>
        </div>
      </div>
    </td>
    <td class="px-md text-text-secondary max-lg:hidden">
      {{ contact.type === 'Supplier' ? 'Pemasok' : 'Pelanggan' }}
    </td>
    <td class="hidden p-0 max-lg:block">
      {{ contact.type === 'Supplier' ? 'Pemasok' : 'Pelanggan' }}
      <template v-if="contact.whatsAppNumber">
        · {{ formatWhatsApp(contact.whatsAppNumber) }}</template
      >
    </td>
    <td class="px-md whitespace-nowrap max-lg:hidden">
      {{ contact.whatsAppNumber ? formatWhatsApp(contact.whatsAppNumber) : '—' }}
    </td>
    <td
      class="px-md text-right whitespace-nowrap max-lg:flex max-lg:items-center max-lg:justify-between max-lg:p-0"
    >
      <span class="text-label text-text-secondary lg:hidden">Belum dibayar</span>
      <div v-if="debt">
        <p class="font-semibold">{{ rupiah(debt.total) }}</p>
        <p class="text-caption text-text-secondary">
          <template v-if="debt.unpaid"
            >{{ debt.unpaid }} nota<span class="lg:hidden"> belum dibayar</span></template
          >
          <template v-else>{{ debt.all ? 'Semua lunas' : 'Belum ada nota' }}</template>
        </p>
      </div>
      <template v-else>—</template>
    </td>
    <td class="px-page max-lg:p-0">
      <div class="flex flex-wrap justify-end gap-x-lg max-lg:justify-start max-lg:gap-x-xl">
        <button
          v-if="!contact.isDefault"
          type="button"
          :class="action"
          class="text-primary"
          @click="$emit('makeDefault')"
        >
          <Star class="size-4.5" aria-hidden="true" />Jadikan default
        </button>
        <button
          type="button"
          :class="action"
          class="text-primary"
          :aria-label="`Ubah ${contact.name}`"
          @click="$emit('edit')"
        >
          <Pencil class="size-4.5" aria-hidden="true" />Ubah
        </button>
        <button
          type="button"
          :class="action"
          class="text-danger"
          :aria-label="`Hapus ${contact.name}`"
          @click="$emit('remove')"
        >
          <Trash2 class="size-4.5" aria-hidden="true" />Hapus
        </button>
      </div>
    </td>
  </tr>
</template>
