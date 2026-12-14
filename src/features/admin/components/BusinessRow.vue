<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import { dateTime, initials, shortDate } from '@/core/utils/format'
import type { AdminBusiness } from '@/types/admin'

const props = defineProps<{ business: AdminBusiness }>()
const router = useRouter()
const open = () => router.push(`/admin/businesses/${props.business.id}`)
</script>

<template>
  <tr
    class="h-16 cursor-pointer border-b border-border hover:bg-background max-lg:flex max-lg:h-auto max-lg:flex-col max-lg:gap-xs max-lg:rounded-card max-lg:border max-lg:bg-surface max-lg:p-lg"
    @click="open"
  >
    <td class="px-page py-sm max-lg:p-0">
      <div class="flex items-center gap-md">
        <span
          class="grid size-9 shrink-0 place-items-center rounded-control bg-primary-soft text-caption font-semibold text-primary-dark"
          aria-hidden="true"
          >{{ initials(business.name) }}</span
        >
        <div>
          <p class="font-semibold">{{ business.name }}</p>
          <p class="text-label text-text-secondary">{{ business.businessType }}</p>
        </div>
      </div>
    </td>
    <td class="px-md max-lg:p-0">
      <p>{{ business.ownerName }}</p>
      <p class="text-label text-text-secondary">{{ business.ownerEmail }}</p>
    </td>
    <td class="px-md text-text-secondary max-lg:p-0">
      <span class="lg:hidden">Terdaftar </span>{{ shortDate(business.createdAt) }}
    </td>
    <td class="px-md text-right font-semibold max-lg:p-0 max-lg:text-left">
      {{ business.slipCount }}<span class="font-normal lg:hidden"> nota</span>
    </td>
    <td class="px-md max-lg:p-0">
      <p>{{ business.lastActiveAt ? dateTime(business.lastActiveAt) : '—' }}</p>
      <p v-if="!business.isActive" class="text-label font-semibold text-warning-text">
        Tidak aktif 30+ hari
      </p>
    </td>
    <td class="px-page text-right max-lg:p-0 max-lg:text-left" @click.stop>
      <RouterLink
        :to="`/admin/businesses/${business.id}`"
        class="inline-flex min-h-11 items-center font-semibold whitespace-nowrap text-primary"
        >Lihat detail</RouterLink
      >
    </td>
  </tr>
</template>
