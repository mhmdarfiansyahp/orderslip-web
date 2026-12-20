<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { Lock, Mail, Users } from 'lucide-vue-next'
import AppDrawer from '@/components/ui/AppDrawer.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppToggle from '@/components/ui/AppToggle.vue'
import { errorMessage } from '@/core/api/api-error'
import { createUser } from '@/services/admin.service'
import type { Role } from '@/types/enums'

const emit = defineEmits<{ close: []; saved: [name: string] }>()

const form = reactive({
  role: 'Owner',
  businessName: '',
  name: '',
  email: '',
  password: '',
  mustChange: true,
})
const roles = [
  { value: 'Owner', label: 'Owner (pemilik usaha)' },
  { value: 'SuperAdmin', label: 'Super admin' },
]
const touched = reactive<Record<string, boolean>>({})
const invalid = computed<Record<string, string>>(() => ({
  businessName: form.role === 'Owner' && !form.businessName.trim() ? 'Nama usaha wajib diisi' : '',
  name: form.name.trim() ? '' : 'Nama wajib diisi',
  email: /^\S+@\S+\.\S+$/.test(form.email.trim()) ? '' : 'Email belum benar',
  password: form.password.length >= 8 ? '' : 'Password minimal 8 karakter',
}))
const shown = (key: string) => (touched[key] ? invalid.value[key] : '')

const errors = ref<{ field?: string; message: string }[]>([])
const saving = ref(false)

function generate() {
  const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789'
  form.password = Array.from(
    crypto.getRandomValues(new Uint32Array(12)),
    (n) => chars[n % chars.length],
  ).join('')
}

async function save() {
  for (const key in invalid.value) touched[key] = true
  errors.value = Object.entries(invalid.value)
    .filter(([, message]) => message)
    .map(([key, message]) => ({ field: `user-${key}`, message }))
  if (errors.value.length) return
  saving.value = true
  try {
    await createUser({
      role: form.role as Role,
      businessName: form.role === 'Owner' ? form.businessName.trim() : null,
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      mustChangePassword: form.mustChange,
    })
    emit('saved', form.name.trim())
  } catch (e) {
    errors.value = [{ message: errorMessage(e) }]
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <AppDrawer
    title="Tambah pengguna"
    save-label="Buat akun"
    :saving="saving"
    :errors="errors"
    @close="emit('close')"
    @save="save"
  >
    <AppSelect v-model="form.role" label="Role (wajib)" :options="roles" />
    <AppInput
      v-if="form.role === 'Owner'"
      id="user-businessName"
      v-model="form.businessName"
      label="Nama usaha (wajib)"
      hint="Usaha baru dibuat bersama akun ini. Tidak tampil bila role Super admin."
      :error="shown('businessName')"
      @blur="touched.businessName = true"
    />
    <AppInput
      id="user-name"
      v-model="form.name"
      label="Nama pemilik (wajib)"
      :icon="Users"
      autocomplete="off"
      :error="shown('name')"
      @blur="touched.name = true"
    />
    <AppInput
      id="user-email"
      v-model="form.email"
      label="Email (wajib)"
      type="email"
      :icon="Mail"
      autocomplete="off"
      :error="shown('email')"
      @blur="touched.email = true"
    />
    <AppInput
      id="user-password"
      v-model="form.password"
      label="Password sementara (wajib)"
      type="password"
      :icon="Lock"
      autocomplete="new-password"
      :error="shown('password')"
      @blur="touched.password = true"
    />
    <button
      type="button"
      class="min-h-11 cursor-pointer self-start font-semibold text-primary"
      @click="generate"
    >
      Buat otomatis
    </button>
    <AppToggle
      v-model="form.mustChange"
      label="Wajib ganti password saat login pertama"
      description="Disarankan, supaya password sementara tidak dipakai terus."
    />
  </AppDrawer>
</template>
