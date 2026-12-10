<script setup lang="ts">
import { LayoutTemplate, Store, Users } from 'lucide-vue-next'
import AppShell from '@/components/layout/AppShell.vue'

const menu = [
  { to: '/admin/businesses', label: 'Daftar Usaha', icon: Store },
  { to: '/admin/users', label: 'Daftar Pengguna', icon: Users },
  { to: '/admin/templates', label: 'Template Usaha', icon: LayoutTemplate },
]
</script>

<template>
  <AppShell :menu="menu"><slot /></AppShell>
</template>
