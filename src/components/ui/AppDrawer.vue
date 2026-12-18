<script setup lang="ts">
import { nextTick, onMounted, useTemplateRef, watch } from 'vue'
import AppButton from './AppButton.vue'

const props = defineProps<{
  title: string
  saveLabel?: string
  saving?: boolean
  /** Ringkasan error di atas form; `field` = id input yang dituju. */
  errors?: { field?: string; message: string }[]
}>()
const emit = defineEmits<{ close: []; save: [] }>()

const dialog = useTemplateRef('dialog')
const summary = useTemplateRef('summary')

// <dialog> modal sudah memberi fokus terkunci, Esc, dan fokus kembali ke pemicu.
onMounted(() => dialog.value?.showModal())
watch(
  () => props.errors,
  async (errors) => {
    if (!errors?.length) return
    await nextTick()
    summary.value?.focus()
  },
)
const close = () => dialog.value?.close()
const focusField = (id: string) => document.getElementById(id)?.focus()
</script>

<template>
  <dialog
    ref="dialog"
    :aria-label="title"
    class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none bg-surface text-text backdrop:bg-backdrop lg:w-120"
    @close="emit('close')"
  >
    <form class="flex h-full flex-col" novalidate @submit.prevent="emit('save')">
      <header class="flex items-center justify-between border-b border-border px-page py-4.5">
        <h2 class="text-section-title font-semibold">{{ title }}</h2>
        <button
          type="button"
          class="min-h-11 cursor-pointer px-xs font-semibold text-primary"
          @click="close"
        >
          Tutup
        </button>
      </header>
      <div class="flex flex-1 flex-col gap-lg overflow-y-auto p-page">
        <div
          v-if="errors?.length"
          ref="summary"
          tabindex="-1"
          role="alert"
          class="rounded-card border border-danger-border bg-danger-soft p-lg text-danger outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
        >
          <p class="font-semibold">Periksa {{ errors.length }} isian sebelum menyimpan</p>
          <ul>
            <li v-for="e in errors" :key="e.message">
              <button
                v-if="e.field"
                type="button"
                class="cursor-pointer text-left underline"
                @click="focusField(e.field)"
              >
                {{ e.message }}
              </button>
              <span v-else>{{ e.message }}</span>
            </li>
          </ul>
        </div>
        <slot />
      </div>
      <footer class="flex justify-end gap-md border-t border-border p-lg">
        <AppButton variant="outline" @click="close">Batal</AppButton>
        <AppButton type="submit" :loading="saving">{{ saveLabel ?? 'Simpan' }}</AppButton>
      </footer>
    </form>
  </dialog>
</template>
