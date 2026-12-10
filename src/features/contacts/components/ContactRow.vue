<script setup lang="ts">
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { initials } from '@/core/utils/format'
import { formatWhatsApp } from '@/core/utils/slip-rules'
import type { Contact } from '@/types/contact'

defineProps<{ contact: Contact }>()
defineEmits<{ makeDefault: []; edit: []; remove: [] }>()
const action = 'inline-flex min-h-11 cursor-pointer items-center px-xs font-semibold'
</script>

<template>
  <tr
    class="h-16 border-b border-border max-md:flex max-md:h-auto max-md:flex-col max-md:gap-xs max-md:rounded-card max-md:border max-md:bg-surface max-md:p-lg"
  >
    <td class="px-page py-sm max-md:p-0">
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
    <td class="px-md text-text-secondary max-md:p-0">
      {{ contact.type === 'Supplier' ? 'Pemasok' : 'Pelanggan' }}
    </td>
    <td class="px-md whitespace-nowrap max-md:p-0">
      {{ contact.whatsAppNumber ? formatWhatsApp(contact.whatsAppNumber) : '—' }}
    </td>
    <td class="px-page max-md:p-0">
      <div class="flex flex-wrap justify-end gap-x-xl max-md:justify-start">
        <button
          v-if="!contact.isDefault"
          type="button"
          :class="action"
          class="text-primary"
          @click="$emit('makeDefault')"
        >
          Jadikan default
        </button>
        <button
          type="button"
          :class="action"
          class="text-primary"
          :aria-label="`Ubah ${contact.name}`"
          @click="$emit('edit')"
        >
          Ubah
        </button>
        <button
          type="button"
          :class="action"
          class="text-danger"
          :aria-label="`Hapus ${contact.name}`"
          @click="$emit('remove')"
        >
          Hapus
        </button>
      </div>
    </td>
  </tr>
</template>
