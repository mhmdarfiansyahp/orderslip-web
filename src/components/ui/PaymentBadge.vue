<script setup lang="ts">
import StatusBadge from './StatusBadge.vue'
import type { PaymentStatus } from '@/types/enums'

defineProps<{ status: PaymentStatus }>()
</script>

<!-- shortcut: DownPayment dan Credit tampil "Belum dibayar", tambah label bila desain memutuskan. -->
<template>
  <StatusBadge
    :label="status === 'Paid' ? 'Lunas' : 'Belum dibayar'"
    :tone="status === 'Paid' ? 'success' : 'warning'"
  />
</template>
