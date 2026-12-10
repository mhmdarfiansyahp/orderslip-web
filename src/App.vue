<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AdminLayout from '@/layouts/AdminLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'
import OwnerLayout from '@/layouts/OwnerLayout.vue'

const layouts = { auth: AuthLayout, owner: OwnerLayout, admin: AdminLayout }
const route = useRoute()
const layout = computed(() => (route.meta.layout ? layouts[route.meta.layout] : null))
</script>

<template>
  <component :is="layout" v-if="layout">
    <RouterView :key="route.path" />
  </component>
  <RouterView v-else />
</template>
