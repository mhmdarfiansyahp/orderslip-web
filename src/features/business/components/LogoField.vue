<script setup lang="ts">
import { onUnmounted, ref, useTemplateRef } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import { alertError, confirmDanger } from '@/composables/useAlert'
import { errorMessage } from '@/core/api/api-error'
import { initials } from '@/core/utils/format'
import { deleteLogo, getLogo, uploadLogo } from '@/services/business.service'

// Batas dari backend (500 KB), bukan 1 MB di catatan desain.
const MAX_BYTES = 500 * 1024
const props = defineProps<{ name: string; hasLogo: boolean }>()
const url = defineModel<string>('url', { required: true })

const input = useTemplateRef('input')
const error = ref('')
const busy = ref(false)

function show(blob?: Blob) {
  if (url.value) URL.revokeObjectURL(url.value)
  url.value = blob ? URL.createObjectURL(blob) : ''
}
if (props.hasLogo) getLogo().then(show, (e) => (error.value = errorMessage(e)))
onUnmounted(show)

async function pick(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  target.value = ''
  if (!file) return
  error.value = ''
  if (!['image/png', 'image/jpeg'].includes(file.type))
    return (error.value = 'Logo harus PNG atau JPG.')
  if (file.size > MAX_BYTES) return (error.value = 'Logo maksimal 500 KB.')
  const image = await createImageBitmap(file).catch(() => null)
  if (!image || image.width < 200 || image.height < 200)
    return (error.value = 'Logo minimal 200×200 px.')
  busy.value = true
  try {
    await uploadLogo(file)
    show(file)
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    busy.value = false
  }
}

async function remove() {
  if (
    !(await confirmDanger('Hapus logo?', 'Nota baru akan memakai inisial usaha.', 'Ya, hapus logo'))
  )
    return
  try {
    await deleteLogo()
    show()
  } catch (e) {
    alertError(errorMessage(e))
  }
}
</script>

<template>
  <div>
    <p class="mb-xs text-label text-text-secondary">Logo usaha (opsional)</p>
    <div class="flex items-center gap-lg">
      <img
        v-if="url"
        :src="url"
        alt="Logo usaha saat ini"
        class="size-16 rounded-control border border-border object-contain"
      />
      <span
        v-else
        class="grid size-16 place-items-center rounded-control border border-primary-border bg-primary-soft text-section-title font-semibold text-primary-dark"
        aria-hidden="true"
        >{{ initials(name) }}</span
      >
      <div>
        <div class="flex gap-md">
          <AppButton variant="outline" :loading="busy" @click="input?.click()">{{
            url ? 'Ganti logo' : 'Unggah logo'
          }}</AppButton>
          <button
            v-if="url"
            type="button"
            class="min-h-11 cursor-pointer font-semibold text-danger"
            @click="remove"
          >
            Hapus logo
          </button>
        </div>
        <p class="mt-xs text-caption text-text-secondary">
          PNG atau JPG, maks. 500 KB, minimal 200×200 px.
        </p>
        <p v-if="error" role="alert" class="text-caption text-danger">{{ error }}</p>
      </div>
    </div>
    <input ref="input" type="file" accept="image/png,image/jpeg" class="hidden" @change="pick" />
  </div>
</template>
