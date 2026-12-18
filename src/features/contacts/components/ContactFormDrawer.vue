<script setup lang="ts">
import { Phone, Users } from 'lucide-vue-next'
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
  { value: 'Supplier', label: 'Pemasok (saya memesan barang darinya)' },
  { value: 'Customer', label: 'Pelanggan (dia memesan barang dari saya)' },
]

const touched = reactive({ name: false, whatsApp: false })
const nameError = computed(() => (form.name.trim() ? '' : 'Nama kontak wajib diisi'))
const whatsAppError = computed(() => {
  const n = normalizeWhatsApp(form.whatsApp)
  if (!form.whatsApp.trim()) return 'Nomor WhatsApp wajib diisi'
  return isValidWhatsApp(n) ? '' : 'Nomor WhatsApp belum benar'
})
// Di bawah kolom diberi contoh; ringkasan error di atas cukup pesan pendeknya.
const whatsAppHelp = computed(() =>
  whatsAppError.value === 'Nomor WhatsApp belum benar'
    ? `${whatsAppError.value}. Contoh: 0812 3456 7890.`
    : whatsAppError.value,
)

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
      :icon="Users"
      maxlength="100"
      autofocus
      :error="touched.name ? nameError : ''"
      @blur="touched.name = true"
    />
    <AppInput
      id="contact-wa"
      v-model="form.whatsApp"
      label="Nomor WhatsApp (wajib)"
      type="tel"
      inputmode="numeric"
      autocomplete="tel"
      :icon="Phone"
      hint="Contoh: 0812 3456 7890"
      :error="touched.whatsApp ? whatsAppHelp : ''"
      @blur="touched.whatsApp = true"
    />
    <AppSelect v-model="form.type" label="Tipe kontak" :options="types" />
    <AppInput
      v-model="form.address"
      label="Alamat (opsional)"
      hint="Untuk catatan Anda, tidak tampil di nota."
    />
    <AppToggle
      v-model="form.isDefault"
      label="Jadikan kontak default"
      description="Otomatis terpilih di “Kepada Yth.” saat membuat nota baru di HP. Hanya satu kontak yang bisa default."
    />
  </AppDrawer>
</template>
