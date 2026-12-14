<script setup lang="ts">
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { dateTime, initials } from '@/core/utils/format'
import type { AdminUser } from '@/types/admin'

defineProps<{ user: AdminUser; isSelf: boolean }>()
defineEmits<{ toggle: [] }>()
</script>

<template>
  <tr
    class="h-16 border-b border-border max-lg:flex max-lg:h-auto max-lg:flex-col max-lg:items-start max-lg:gap-xs max-lg:rounded-card max-lg:border max-lg:bg-surface max-lg:p-lg"
  >
    <td class="px-page py-sm max-lg:p-0">
      <div class="flex items-center gap-md">
        <span
          class="grid size-9 shrink-0 place-items-center rounded-pill bg-muted text-caption font-semibold text-text-strong"
          aria-hidden="true"
          >{{ initials(user.name) }}</span
        >
        <div>
          <p class="font-semibold">{{ user.name }}</p>
          <p class="text-label text-text-secondary">{{ user.email }}</p>
        </div>
      </div>
    </td>
    <td class="px-md max-lg:p-0">
      <StatusBadge
        :label="user.role === 'SuperAdmin' ? 'Super admin' : 'Owner'"
        :tone="user.role === 'SuperAdmin' ? 'info' : 'neutral'"
      />
    </td>
    <td class="px-md max-lg:p-0">{{ user.businessName ?? '—' }}</td>
    <td class="px-md max-lg:p-0">
      <StatusBadge
        :label="user.isActive ? 'Aktif' : 'Nonaktif'"
        :tone="user.isActive ? 'success' : 'neutral'"
      />
    </td>
    <td class="px-md text-text-secondary max-lg:p-0">
      <span class="lg:hidden">Login terakhir: </span
      >{{ user.lastLoginAt ? dateTime(user.lastLoginAt) : '—' }}
    </td>
    <td class="px-page text-right max-lg:p-0">
      <span v-if="isSelf" class="text-text-secondary">—</span>
      <button
        v-else
        type="button"
        class="min-h-11 cursor-pointer font-semibold"
        :class="user.isActive ? 'text-danger' : 'text-primary'"
        :aria-label="`${user.isActive ? 'Nonaktifkan' : 'Aktifkan'} ${user.name}`"
        @click="$emit('toggle')"
      >
        {{ user.isActive ? 'Nonaktifkan' : 'Aktifkan' }}
      </button>
    </td>
  </tr>
</template>
