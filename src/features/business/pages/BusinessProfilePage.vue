<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { Store } from 'lucide-vue-next'
import PageHeader from '@/components/layout/PageHeader.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { alertError, alertSuccess } from '@/composables/useAlert'
import { useAsync } from '@/composables/useAsync'
import { useUnsavedGuard } from '@/composables/useUnsavedGuard'
import { errorMessage } from '@/core/api/api-error'
import { clock, longDate } from '@/core/utils/format'
import { getBusiness, updateBusiness } from '@/services/business.service'
import { useAuthStore } from '@/stores/auth.store'
import type { Business } from '@/types/business'
import LetterheadPreview from '../components/LetterheadPreview.vue'
import LogoField from '../components/LogoField.vue'
import ProfileSkeleton from '../components/ProfileSkeleton.vue'

const auth = useAuthStore()
const { data, error, loading, reload } = useAsync(getBusiness)
const saved = ref<Business>()
const form = reactive({ name: '', address: '', slipPrefix: '', footerText: '' })
const logoUrl = ref('')

function reset(b = saved.value) {
  if (!b) return
  saved.value = b
  Object.assign(form, {
    name: b.name,
    address: b.address ?? '',
    slipPrefix: b.slipPrefix,
    footerText: b.footerText ?? '',
  })
  submitted.value = false
}
const submitted = ref(false)
watch(data, (b) => reset(b))
watch(
  () => form.slipPrefix,
  (v) => (form.slipPrefix = v.toUpperCase()),
)

const changes = computed(() => {
  const b = saved.value
  if (!b) return 0
  return (['name', 'address', 'slipPrefix', 'footerText'] as const).filter(
    (k) => form[k] !== (b[k] ?? ''),
  ).length
})
useUnsavedGuard(() => changes.value > 0)

const errors = computed(() => ({
  name: !form.name.trim()
    ? 'Nama usaha wajib diisi'
    : form.name.length > 60
      ? 'Maksimal 60 karakter'
      : '',
  address: !form.address.trim()
    ? 'Alamat wajib diisi'
    : form.address.length > 120
      ? 'Maksimal 120 karakter'
      : '',
  slipPrefix: /^[A-Z0-9]{2,5}$/.test(form.slipPrefix) ? '' : 'Prefix 2–5 huruf kapital atau angka',
  footerText: form.footerText.length > 60 ? 'Maksimal 60 karakter' : '',
}))
const nextNumber = computed(
  () => `${form.slipPrefix}-${String((saved.value?.lastSlipNumber ?? 0) + 1).padStart(4, '0')}`,
)

const saving = ref(false)
// Waktu dari jam browser: API tidak mengirim waktu ubah profil.
const savedAt = ref('')
async function save() {
  submitted.value = true
  if (Object.values(errors.value).some(Boolean)) return
  saving.value = true
  try {
    const updated = await updateBusiness({
      name: form.name.trim(),
      address: form.address.trim(),
      slipPrefix: form.slipPrefix,
      footerText: form.footerText.trim() || null,
      businessType: saved.value!.businessType,
      accentColor: saved.value!.accentColor,
    })
    reset(updated)
    auth.setBusinessName(updated.name)
    savedAt.value = new Date().toISOString()
    alertSuccess(
      'Profil usaha disimpan',
      undefined,
      `Nota baru dari aplikasi HP akan memakai kop ini dan nomor ${nextNumber.value}.`,
    )
  } catch (e) {
    alertError(errorMessage(e))
  } finally {
    saving.value = false
  }
}
const section = 'flex flex-col gap-lg border-b border-border p-page'
const shown = (key: keyof typeof form) => (submitted.value ? errors.value[key] : '')
</script>

<template>
  <PageHeader
    title="Profil Usaha"
    subtitle="Kop dan penutup nota. Dipakai di setiap nota baru yang dibuat dari aplikasi HP."
  />

  <EmptyState v-if="error && !loading" title="Gagal memuat profil usaha" :description="error">
    <AppButton @click="reload">Coba lagi</AppButton>
  </EmptyState>
  <ProfileSkeleton v-else-if="!saved" />
  <div v-else class="grid items-start gap-page xl:grid-cols-[1fr_440px]">
    <form
      class="overflow-hidden rounded-card border border-border bg-surface"
      novalidate
      @submit.prevent="save"
    >
      <fieldset :class="section">
        <div>
          <h2 class="text-section-title font-semibold">Kop nota</h2>
          <p class="text-label text-text-secondary">Tampil di kiri atas nota.</p>
        </div>
        <LogoField v-model:url="logoUrl" :name="form.name" :has-logo="saved.hasLogo" />
        <AppInput
          v-model="form.name"
          label="Nama usaha (wajib)"
          :icon="Store"
          maxlength="60"
          :error="shown('name')"
        />
        <AppInput
          v-model="form.address"
          label="Alamat usaha (wajib)"
          multiline
          maxlength="120"
          hint="Boleh 2 baris. Tekan Enter untuk baris baru."
          :counter="`${form.address.length}/120`"
          :error="shown('address')"
        />
      </fieldset>
      <fieldset :class="section">
        <div>
          <h2 class="text-section-title font-semibold">Nomor nota</h2>
          <p class="text-label text-text-secondary">
            Nomor dibuat otomatis berurutan di aplikasi HP.
          </p>
        </div>
        <div class="flex flex-col gap-md lg:flex-row lg:items-end">
          <AppInput
            v-model="form.slipPrefix"
            label="Prefix (wajib)"
            maxlength="5"
            class="lg:w-40"
            :error="shown('slipPrefix')"
          />
          <p
            class="flex h-control items-center rounded-control border border-border bg-background px-md max-lg:h-11"
          >
            <span class="text-text-secondary">Nota berikutnya:&nbsp;</span>
            <strong>{{ nextNumber }}</strong>
          </p>
        </div>
        <p v-if="!shown('slipPrefix')" class="text-caption text-text-secondary">
          2–5 huruf kapital atau angka. Nota lama tetap memakai nomor lamanya.
        </p>
      </fieldset>
      <fieldset :class="section">
        <div>
          <h2 class="text-section-title font-semibold">Penutup nota</h2>
          <p class="text-label text-text-secondary">
            Tampil di bagian bawah nota, di atas jam cetak.
          </p>
        </div>
        <AppInput
          v-model="form.footerText"
          label="Teks penutup (opsional)"
          maxlength="60"
          hint="Contoh: “Terima kasih, sampai jumpa besok”. Maks 60 karakter."
          :error="shown('footerText')"
        />
      </fieldset>
      <div
        class="flex flex-wrap items-center justify-between gap-md bg-surface p-page max-lg:flex-col max-lg:items-stretch"
      >
        <p
          class="flex items-center gap-sm max-lg:order-last"
          :class="changes ? 'font-semibold text-warning-text' : 'text-text-secondary'"
          aria-live="polite"
        >
          <span v-if="changes" class="size-2 shrink-0 rounded-pill bg-warning" aria-hidden="true" />
          {{
            changes
              ? `${changes} perubahan belum disimpan`
              : savedAt
                ? `Tersimpan ${longDate(savedAt)}, ${clock(savedAt)}`
                : 'Tidak ada perubahan.'
          }}
        </p>
        <div class="flex flex-wrap gap-md max-lg:grid max-lg:grid-cols-2 max-lg:gap-sm">
          <AppButton
            variant="outline"
            class="max-lg:h-auto max-lg:min-h-11 max-lg:px-xs max-lg:whitespace-normal"
            :disabled="!changes || saving"
            @click="reset()"
            >Batalkan perubahan</AppButton
          >
          <AppButton
            type="submit"
            class="max-lg:order-first max-lg:h-auto max-lg:min-h-11 max-lg:px-xs max-lg:whitespace-normal"
            :disabled="!changes"
            :loading="saving"
            >Simpan perubahan</AppButton
          >
        </div>
      </div>
    </form>
    <aside class="rounded-card border border-border bg-surface p-page">
      <LetterheadPreview
        :name="form.name"
        :address="form.address"
        :footer="form.footerText"
        :next-number="nextNumber"
        :logo-url="logoUrl"
      />
    </aside>
  </div>
</template>
