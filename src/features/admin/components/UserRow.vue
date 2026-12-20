<script setup lang="ts">
import { computed } from 'vue'
import { Key, UserCheck, UserX } from 'lucide-vue-next'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { initials, lastSeen } from '@/core/utils/format'
import type { AdminUser } from '@/types/admin'

const props = defineProps<{ user: AdminUser; isSelf: boolean }>()
const roleLabel = computed(() => (props.user.role === 'SuperAdmin' ? 'Super admin' : 'Owner'))
defineEmits<{ toggle: []; reset: [] }>()
const action = 'inline-flex min-h-11 cursor-pointer items-center gap-sm px-xs font-semibold'
</script>

<template>
  <tr
    class="h-16 border-b border-border max-lg:relative max-lg:grid max-lg:h-auto max-lg:grid-cols-2 max-lg:gap-x-md max-lg:gap-y-md max-lg:rounded-card max-lg:border max-lg:bg-surface max-lg:p-lg"
  >
    <td class="px-page py-sm max-lg:col-span-2 max-lg:p-0">
      <div class="flex items-center gap-md">
        <span
          class="grid size-9 shrink-0 place-items-center rounded-pill bg-muted text-caption font-semibold text-text-strong"
          aria-hidden="true"
          >{{ initials(user.name) }}</span
        >
        <div class="max-w-60 break-words">
          <p class="font-semibold">{{ user.name }}</p>
          <p class="text-label text-text-secondary">{{ user.email }}</p>
        </div>
      </div>
      <div class="absolute top-lg right-lg flex flex-col items-end gap-xs lg:hidden">
        <StatusBadge
          :label="user.isActive ? 'Aktif' : 'Nonaktif'"
          :tone="user.isActive ? 'success' : 'neutral'"
        />
        <StatusBadge :label="roleLabel" :tone="user.role === 'SuperAdmin' ? 'info' : 'neutral'" />
      </div>
    </td>
    <td class="px-md max-lg:hidden">
      <StatusBadge :label="roleLabel" :tone="user.role === 'SuperAdmin' ? 'info' : 'neutral'" />
    </td>
    <td class="px-md max-lg:p-0">
      <span class="block text-caption text-text-secondary lg:hidden">Usaha</span>
      <span class="inline-block max-w-52 break-words">{{ user.businessName ?? '—' }}</span>
    </td>
    <td class="px-md max-lg:hidden">
      <StatusBadge
        :label="user.isActive ? 'Aktif' : 'Nonaktif'"
        :tone="user.isActive ? 'success' : 'neutral'"
      />
    </td>
    <td class="px-md whitespace-nowrap text-text-secondary max-lg:p-0 max-lg:text-text">
      <span class="block text-caption text-text-secondary lg:hidden">Terakhir login</span>
      {{ user.lastLoginAt ? lastSeen(user.lastLoginAt) : '—' }}
    </td>
    <td
      class="px-page text-right whitespace-nowrap max-lg:col-span-2 max-lg:border-t max-lg:border-border max-lg:p-0 max-lg:pt-sm max-lg:text-left"
    >
      <template v-if="isSelf">
        <span class="text-text-secondary max-lg:hidden">—</span>
        <span class="text-label text-text-secondary lg:hidden"
          >Akun Anda · tidak bisa dinonaktifkan</span
        >
      </template>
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
