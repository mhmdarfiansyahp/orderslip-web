<script setup lang="ts">
import PageHeader from '@/components/layout/PageHeader.vue'
import AppButton from '@/components/ui/AppButton.vue'
import TemplateCard from '../components/TemplateCard.vue'
import { templates } from '../templates'
</script>

<template>
  <PageHeader
    title="Template Usaha"
    subtitle="Dipilih pemilik saat pertama membuka aplikasi HP, untuk mengisi barang, satuan, dan mode nota awal."
    subtitle-short="Dipilih pemilik saat pertama membuka aplikasi HP."
    inline
  >
    <AppButton disabled
      ><span>Tambah<span class="max-lg:sr-only"> template</span></span></AppButton
    >
  </PageHeader>
  <p class="mb-lg rounded-card border border-warning-border bg-warning-soft p-md text-warning-text">
    Data contoh. Menambah dan menyimpan template belum bisa karena backend belum menyediakannya.
  </p>
  <div class="grid items-start gap-lg md:grid-cols-2 xl:grid-cols-3">
    <TemplateCard v-for="t in templates" :key="t.id" :template="t" />
  </div>
</template>
