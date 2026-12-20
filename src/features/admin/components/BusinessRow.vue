<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { Eye } from 'lucide-vue-next'
import { initials, lastSeen, shortDate } from '@/core/utils/format'
import type { AdminBusiness } from '@/types/admin'

const props = defineProps<{ business: AdminBusiness }>()
const router = useRouter()
const open = () => router.push(`/admin/businesses/${props.business.id}`)
// Status usaha mengikuti akun pemiliknya; catatan 30 hari hanya bila akun nonaktif dan lama tidak aktif.
const note = computed(() => {
  const { isActive, lastActiveAt } = props.business
  if (isActive) return ''
  const days = lastActiveAt ? (Date.now() - new Date(lastActiveAt).getTime()) / 864e5 : Infinity
  return days >= 30 ? 'Tidak aktif 30+ hari' : 'Akun dinonaktifkan'
})
</script>

<template>
  <tr
    class="h-16 cursor-pointer border-b border-border hover:bg-background max-lg:grid max-lg:h-auto max-lg:grid-cols-2 max-lg:gap-x-md max-lg:gap-y-md max-lg:rounded-card max-lg:border max-lg:bg-surface max-lg:p-lg"
    @click="open"
  >
    <td class="px-page py-sm max-lg:col-span-2 max-lg:p-0">
      <div class="flex items-center gap-md">
        <span
          class="grid size-9 shrink-0 place-items-center rounded-control bg-primary-soft text-caption font-semibold text-primary-dark"
          aria-hidden="true"
          >{{ initials(business.name) }}</span
        >
        <div class="max-w-72 break-words">
          <p class="font-semibold">{{ business.name }}</p>
          <p class="text-label text-text-secondary">{{ business.businessType }}</p>
        </div>
      </div>
    </td>
    <td class="max-w-56 px-md break-words max-lg:col-span-2 max-lg:max-w-none max-lg:p-0">
      <p>{{ business.ownerName }}</p>
      <p class="text-label text-text-secondary">{{ business.ownerEmail }}</p>
    </td>
    <td class="px-md text-text-secondary max-lg:hidden">{{ shortDate(business.createdAt) }}</td>
    <td class="px-md text-right font-semibold max-lg:p-0 max-lg:text-left">
      <span class="block text-caption font-normal text-text-secondary lg:hidden">Jumlah nota</span>
      {{ business.slipCount }}
    </td>
    <td class="px-md max-lg:p-0">
      <span class="block text-caption text-text-secondary lg:hidden">Terakhir aktif</span>
      <p>{{ business.lastActiveAt ? lastSeen(business.lastActiveAt) : '—' }}</p>
      <p v-if="note" class="text-label font-semibold text-warning-text">{{ note }}</p>
    </td>
    <td
      class="px-page text-right max-lg:col-span-2 max-lg:border-t max-lg:border-border max-lg:p-0 max-lg:pt-sm max-lg:text-left"
      @click.stop
    >
      <RouterLink
        :to="`/admin/businesses/${business.id}`"
        class="inline-flex min-h-11 items-center gap-sm font-semibold whitespace-nowrap text-primary"
        ><Eye class="size-4.5" aria-hidden="true" />Lihat detail</RouterLink
      >
    </td>
  </tr>
</template>
