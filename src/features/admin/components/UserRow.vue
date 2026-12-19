<script setup lang="ts">
import { Key, UserCheck, UserX } from 'lucide-vue-next'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { dateTime, initials } from '@/core/utils/format'
import type { AdminUser } from '@/types/admin'

defineProps<{ user: AdminUser; isSelf: boolean }>()
defineEmits<{ toggle: []; reset: [] }>()
const action = 'inline-flex min-h-11 cursor-pointer items-center gap-sm px-xs font-semibold'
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
    <td class="px-md whitespace-nowrap text-text-secondary max-lg:p-0">
      <span class="lg:hidden">Login terakhir: </span
      >{{ user.lastLoginAt ? dateTime(user.lastLoginAt) : '—' }}
    </td>
    <td class="px-page text-right whitespace-nowrap max-lg:p-0">
      <span v-if="isSelf" class="text-text-secondary">—</span>
      <div
        v-else
        class="flex justify-end gap-x-lg max-lg:flex-wrap max-lg:justify-start max-lg:gap-x-xl"
      >
        <button
          v-if="user.role === 'Owner'"
          type="button"
          :class="action"
          class="text-primary"
          :aria-label="`Reset password ${user.name}`"
          @click="$emit('reset')"
        >
          <Key class="size-4.5" aria-hidden="true" />Reset password
        </button>
        <button
          type="button"
          :class="[action, user.isActive ? 'text-danger' : 'text-primary']"
          :aria-label="`${user.isActive ? 'Nonaktifkan' : 'Aktifkan'} ${user.name}`"
          @click="$emit('toggle')"
        >
          <component :is="user.isActive ? UserX : UserCheck" class="size-4.5" aria-hidden="true" />
          {{ user.isActive ? 'Nonaktifkan' : 'Aktifkan' }}
        </button>
      </div>
    </td>
  </tr>
</template>
