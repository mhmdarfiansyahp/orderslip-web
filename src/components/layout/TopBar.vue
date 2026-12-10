<script setup lang="ts">
import { Menu } from 'lucide-vue-next'
import AppLogo from '@/components/ui/AppLogo.vue'
import { initials } from '@/core/utils/format'
import { useAuthStore } from '@/stores/auth.store'

defineProps<{ open: boolean }>()
defineEmits<{ menu: [] }>()
const auth = useAuthStore()
</script>

<template>
  <header
    class="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border bg-surface px-sm lg:hidden"
  >
    <button
      type="button"
      class="grid size-11 cursor-pointer place-items-center rounded-control"
      aria-label="Buka menu"
      :aria-expanded="open"
      @click="$emit('menu')"
    >
      <Menu class="size-6" aria-hidden="true" />
    </button>
    <AppLogo />
    <span
      class="grid size-9 place-items-center rounded-pill bg-primary-soft text-label font-semibold text-primary-dark"
      aria-hidden="true"
    >
      {{ initials(auth.user?.businessName ?? auth.user?.name ?? '') }}
    </span>
  </header>
</template>
