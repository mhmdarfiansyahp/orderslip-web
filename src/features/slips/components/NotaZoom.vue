<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { X } from 'lucide-vue-next'
import { alertError } from '@/composables/useAlert'
import type { Slip } from '@/types/slip'
import { renderNota } from '../nota-png'
import NotaView from './NotaView.vue'

const props = defineProps<{ slip: Slip }>()
const dialog = useTemplateRef('dialog')
const image = ref('')
const busy = ref(false)

async function open() {
  if (busy.value) return
  busy.value = true
  try {
    image.value = await renderNota(props.slip)
    dialog.value?.showModal()
  } catch {
    alertError('Gambar nota gagal dibuat.', open)
  } finally {
    busy.value = false
  }
}
</script>

<!-- Di bawah lg pratinjau bisa diketuk untuk membuka gambar ukuran penuh. -->
<template>
  <div class="relative print:static">
    <NotaView :slip="slip" class="shadow-lg print:shadow-none" />
    <button
      type="button"
      class="absolute inset-0 cursor-zoom-in rounded-control lg:hidden print:hidden"
      :class="{ 'animate-pulse bg-black/5': busy }"
      aria-label="Perbesar pratinjau nota"
      :aria-busy="busy"
      @click="open"
    />
    <dialog
      ref="dialog"
      class="fixed inset-0 m-0 size-full max-h-none max-w-none flex-col bg-surface p-0 open:flex print:hidden"
      :aria-label="`Nota ${slip.number}, ukuran penuh`"
    >
      <div class="flex items-center justify-between border-b border-border p-sm pl-lg">
        <p class="font-semibold">Nota {{ slip.number }}</p>
        <button
          type="button"
          class="inline-flex size-11 cursor-pointer items-center justify-center rounded-control text-primary"
          aria-label="Tutup"
          @click="dialog?.close()"
        >
          <X class="size-6" aria-hidden="true" />
        </button>
      </div>
      <div class="flex-1 overflow-auto bg-background">
        <img
          v-if="image"
          :src="image"
          :alt="`Gambar nota ${slip.number}`"
          class="mx-auto h-auto w-full max-w-270"
        />
      </div>
    </dialog>
  </div>
</template>
