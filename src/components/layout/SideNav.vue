<script setup lang="ts">
import { computed, type Component } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { LogOut } from 'lucide-vue-next'
import AppLogo from '@/components/ui/AppLogo.vue'
import { initials } from '@/core/utils/format'
import { useAuthStore } from '@/stores/auth.store'

defineProps<{ menu: { to: string; label: string; icon: Component }[] }>()

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const isOwner = computed(() => auth.user?.role === 'Owner')
const displayName = computed(
  () => (isOwner.value ? auth.user?.businessName : auth.user?.name) ?? auth.user?.name ?? '',
)

function logout() {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <div class="flex h-full flex-col overflow-y-auto bg-surface p-page">
    <AppLogo />
    <nav aria-label="Menu utama" class="mt-main flex flex-col gap-xs">
      <RouterLink
        v-for="item in menu"
        :key="item.to"
        :to="item.to"
        :aria-current="route.path.startsWith(item.to) ? 'page' : undefined"
        class="flex min-h-control items-center gap-md rounded-control px-lg max-lg:min-h-11"
        :class="
          route.path.startsWith(item.to)
            ? 'bg-primary-soft font-semibold text-primary'
            : 'text-text-secondary hover:bg-muted'
        "
      >
        <component :is="item.icon" class="size-5" aria-hidden="true" />{{ item.label }}
      </RouterLink>
    </nav>
    <div class="mt-auto pt-page">
      <div class="flex items-center gap-md rounded-card bg-background p-md">
        <span
          class="grid size-11 shrink-0 place-items-center rounded-pill bg-primary-soft font-semibold text-primary-dark"
          aria-hidden="true"
          >{{ initials(displayName) }}</span
        >
        <div class="min-w-0">
          <p class="truncate font-semibold">{{ displayName }}</p>
          <p class="text-caption text-text-secondary">
            {{ isOwner ? 'Pemilik usaha' : 'Super admin' }}
          </p>
        </div>
      </div>
      <button
        type="button"
        class="mt-sm flex min-h-11 w-full cursor-pointer items-center gap-md rounded-control px-lg text-text-secondary hover:bg-muted"
        @click="logout"
      >
        <LogOut class="size-5" aria-hidden="true" />Keluar
      </button>
    </div>
  </div>
</template>
