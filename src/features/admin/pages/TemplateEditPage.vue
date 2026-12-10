<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ChevronLeft } from 'lucide-vue-next'
import PageHeader from '@/components/layout/PageHeader.vue'
import AppButton from '@/components/ui/AppButton.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { modeLabel, templates } from '../templates'

const id = String(useRoute().params.id)
const template = computed(() => templates.find((t) => t.id === id))
const units = computed(() => [...new Set(template.value?.items.map((i) => i.unit))])
const active = ref(template.value?.active ?? false)
const card = 'rounded-card border border-border bg-surface p-page'
</script>

<template>
  <RouterLink
    to="/admin/templates"
    class="mb-md inline-flex min-h-11 items-center gap-xs font-semibold text-primary"
  >
    <ChevronLeft class="size-5" aria-hidden="true" />Template Usaha
  </RouterLink>

  <EmptyState
    v-if="!template"
    title="Template tidak ditemukan"
    description="Pilih template dari daftar."
  />
  <template v-else>
    <PageHeader
      :title="template.name"
      subtitle="Perubahan hanya berlaku untuk usaha yang memilih template ini setelah disimpan."
    >
      <AppButton variant="outline" to="/admin/templates">Batal</AppButton>
      <!-- shortcut: halaman ini baca saja sampai backend punya endpoint template. -->
      <AppButton disabled>Simpan template</AppButton>
    </PageHeader>
    <div class="grid items-start gap-lg xl:grid-cols-[1fr_340px]">
      <section :class="card">
        <h2 class="text-section-title font-semibold">Barang awal</h2>
        <p class="mb-lg text-label text-text-secondary">
          Disalin ke usaha baru. Harga dikosongkan; pemilik mengisi sendiri.
        </p>
        <p v-if="!template.items.length" class="text-text-secondary">Tanpa barang.</p>
        <ol>
          <li
            v-for="(item, i) in template.items"
            :key="item.name"
            class="flex h-row items-center gap-lg border-t border-border"
          >
            <span class="w-8 font-semibold">{{ i + 1 }}</span>
            <span class="flex-1 font-semibold">{{ item.name }}</span>
            <span class="rounded-pill bg-muted px-md py-xs text-label font-semibold">{{
              item.unit
            }}</span>
          </li>
        </ol>
      </section>
      <section :class="card" class="flex flex-col gap-lg">
        <h2 class="text-section-title font-semibold">Pengaturan</h2>
        <div>
          <p class="text-label text-text-secondary">Mode nota awal</p>
          <p class="font-semibold">{{ modeLabel(template.mode) }}</p>
        </div>
        <div>
          <p class="mb-xs text-label text-text-secondary">Satuan yang disiapkan</p>
          <div class="flex flex-wrap gap-sm">
            <span
              v-for="u in units"
              :key="u"
              class="rounded-pill bg-muted px-md py-xs text-label font-semibold"
              >{{ u }}</span
            >
          </div>
        </div>
        <p class="rounded-card border border-primary-border bg-primary-soft p-md text-primary-dark">
          {{ active ? 'Bisa dipilih di aplikasi HP.' : 'Draf: belum tampil di aplikasi HP.' }}
          Usaha yang sudah memakai template ini tidak ikut berubah.
        </p>
      </section>
    </div>
  </template>
</template>
