<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import AppDrawer from '@/components/ui/AppDrawer.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppToggle from '@/components/ui/AppToggle.vue'
import { errorMessage } from '@/core/api/api-error'
import { isValidWhatsApp, normalizeWhatsApp } from '@/core/utils/slip-rules'
import { createContact, updateContact } from '@/services/contact.service'
import type { Contact } from '@/types/contact'
import type { ContactType } from '@/types/enums'

const props = defineProps<{ contact?: Contact }>()
const emit = defineEmits<{ close: []; saved: [name: string] }>()

const form = reactive({
  name: props.contact?.name ?? '',
  whatsApp: props.contact?.whatsAppNumber ?? '',
  address: props.contact?.address ?? '',
  type: (props.contact?.type ?? 'Supplier') as string,
  isDefault: props.contact?.isDefault ?? false,
})
const types = [
  { value: 'Supplier', label: 'Pemasok' },
  { value: 'Customer', label: 'Pelanggan' },
]

const touched = reactive({ name: false, whatsApp: false })
const nameError = computed(() => (form.name.trim() ? '' : 'Nama kontak wajib diisi'))
const whatsAppError = computed(() => {
  const n = normalizeWhatsApp(form.whatsApp)
  return form.whatsApp.trim() && !isValidWhatsApp(n) ? 'Nomor WhatsApp belum benar' : ''
})

const errors = ref<{ field?: string; message: string }[]>([])
const saving = ref(false)

async function save() {
  touched.name = touched.whatsApp = true
  errors.value = [
    ...(nameError.value ? [{ field: 'contact-name', message: nameError.value }] : []),
    ...(whatsAppError.value ? [{ field: 'contact-wa', message: whatsAppError.value }] : []),
  ]
  if (errors.value.length) return
  saving.value = true
  const body = {
    name: form.name.trim(),
    whatsAppNumber: normalizeWhatsApp(form.whatsApp) || null,
    address: form.address.trim() || null,
    type: form.type as ContactType,
    isDefault: form.isDefault,
  }
  try {
    await (props.contact ? updateContact(props.contact.id, body) : createContact(body))
    emit('saved', body.name)
  } catch (e) {
    errors.value = [{ message: errorMessage(e) }]
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <AppDrawer
    :title="contact ? 'Ubah kontak' : 'Tambah kontak'"
    :saving="saving"
    :errors="errors"
    @close="emit('close')"
    @save="save"
  >
    <AppInput
      id="contact-name"
      v-model="form.name"
      label="Nama kontak (wajib)"
      maxlength="100"
      autofocus
      :error="touched.name ? nameError : ''"
      @blur="touched.name = true"
    />
    <AppSelect v-model="form.type" label="Tipe" :options="types" />
    <AppInput
      id="contact-wa"
      v-model="form.whatsApp"
      label="Nomor WhatsApp (opsional)"
      type="tel"
      inputmode="numeric"
      autocomplete="tel"
      hint="Contoh: 0812-3456-7890"
      :error="touched.whatsApp ? whatsAppError : ''"
      @blur="touched.whatsApp = true"
    />
    <AppInput v-model="form.address" label="Alamat (opsional)" multiline />
    <AppToggle
      v-model="form.isDefault"
      label="Jadikan default"
      description="Otomatis terpilih di “Kepada Yth.” saat membuat nota."
    />
  </AppDrawer>
</template>
