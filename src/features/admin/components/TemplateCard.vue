<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Pencil } from 'lucide-vue-next'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { modeLabel, type Template } from '../templates'

defineProps<{ template: Template }>()
</script>

<template>
  <article class="flex flex-col rounded-card border border-border bg-surface p-xl">
    <div class="flex items-start justify-between gap-md">
      <h2 class="text-tile-title font-semibold">{{ template.name }}</h2>
      <StatusBadge
        :label="template.active ? 'Aktif' : 'Draf'"
        :tone="template.active ? 'success' : 'neutral'"
      />
    </div>
    <p class="mt-sm text-label text-text-secondary">Mode: {{ modeLabel(template.mode) }}</p>
    <p class="mt-sm flex-1">
      {{
        template.items.map((i) => `${i.name} (${i.unit})`).join(', ') ||
        'Tanpa barang. Pemilik mengisi barang dan satuan sendiri.'
      }}
    </p>
    <div class="mt-md flex items-center justify-between border-t border-border pt-sm">
      <p class="text-label text-text-secondary">{{ template.items.length }} barang</p>
      <RouterLink
        :to="`/admin/templates/${template.id}`"
        class="inline-flex min-h-11 items-center gap-sm font-semibold text-primary"
        ><Pencil class="size-4.5" aria-hidden="true" />Ubah template</RouterLink
      >
    </div>
  </article>
</template>
