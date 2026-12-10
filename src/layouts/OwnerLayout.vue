<script setup lang="ts">
import { Box, ChartColumn, ReceiptText, Store, Users } from 'lucide-vue-next'
import AppShell from '@/components/layout/AppShell.vue'

const menu = [
  { to: '/dashboard', label: 'Ringkasan', icon: ChartColumn },
  { to: '/slips', label: 'Riwayat Nota', icon: ReceiptText },
  { to: '/items', label: 'Barang', icon: Box },
  { to: '/contacts', label: 'Kontak', icon: Users },
  { to: '/business', label: 'Profil Usaha', icon: Store },
]
</script>

<template>
  <AppShell :menu="menu"><slot /></AppShell>
</template>
