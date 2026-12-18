<script setup lang="ts">
import { Box } from 'lucide-vue-next'
import { computed, reactive, ref } from 'vue'
import AppDrawer from '@/components/ui/AppDrawer.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppToggle from '@/components/ui/AppToggle.vue'
import MoneyInput from '@/components/ui/MoneyInput.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { errorMessage } from '@/core/api/api-error'
import { createItem, updateItem } from '@/services/item.service'
import { createUnit } from '@/services/unit.service'
import type { Item } from '@/types/item'
import type { Unit } from '@/types/unit'

const props = defineProps<{ item?: Item; items: Item[]; units: Unit[] }>()
const emit = defineEmits<{ close: []; saved: [name: string] }>()

const units = ref([...props.units])
// Yang diketik adalah posisi (nomor di daftar), bukan sortOrder mentah yang bisa bolong atau ganda.
const position = props.item
  ? props.items.findIndex((i) => i.id === props.item!.id) + 1
  : props.items.length + 1
const form = reactive({
  name: props.item?.name ?? '',
  unitId: props.item?.unitId ?? props.units[0]?.id ?? '',
  price: props.item?.price ?? 0,
  sortOrder: String(position),
  isActive: props.item?.isActive ?? true,
})
const options = computed(() =>
  units.value.map((u) => ({
    value: u.id,
    label: u.allowDecimal ? `${u.name} (boleh desimal, mis. 0,5)` : u.name,
  })),
)

const nameTouched = ref(false)
const nameError = computed(() => {
  const name = form.name.trim().toLowerCase()
  if (!name) return 'Nama barang wajib diisi'
  if (name.length > 40) return 'Nama barang maksimal 40 karakter'
  if (props.items.some((i) => i.id !== props.item?.id && i.name.toLowerCase() === name))
    return 'Nama barang sudah ada'
  return ''
})

// Ringkasan di atas form memakai pesan pendek; di bawah isian ditambah saran.
const nameHelp = computed(() =>
  nameError.value === 'Nama barang sudah ada'
    ? `${nameError.value}. Pakai nama lain, misalnya “${form.name.trim()} super”.`
    : nameError.value,
)

const errors = ref<{ field?: string; message: string }[]>([])
const saving = ref(false)

const newUnit = reactive({ open: false, name: '', allowDecimal: false, saving: false })
async function addUnit() {
  if (!newUnit.name.trim()) return
  newUnit.saving = true
  try {
    const unit = await createUnit({ name: newUnit.name.trim(), allowDecimal: newUnit.allowDecimal })
    units.value.push(unit)
    form.unitId = unit.id
    Object.assign(newUnit, { open: false, name: '', allowDecimal: false })
    errors.value = []
  } catch (e) {
    errors.value = [{ message: errorMessage(e) }]
  } finally {
    newUnit.saving = false
  }
}

async function save() {
  if (saving.value) return
  nameTouched.value = true
  errors.value = [
    ...(nameError.value ? [{ field: 'item-name', message: nameError.value }] : []),
    ...(form.unitId ? [] : [{ message: 'Pilih satuan' }]),
  ]
  if (errors.value.length) return
  saving.value = true
  const body = {
    name: form.name.trim(),
    unitId: form.unitId,
    categoryId: props.item?.categoryId ?? null,
    price: form.price,
    sortOrder: props.item?.sortOrder ?? Math.max(0, ...props.items.map((i) => i.sortOrder)) + 1,
    isActive: form.isActive,
  }
  try {
    const last = props.items.length + (props.item ? 0 : 1)
    // Kosong atau bukan angka = urutan tidak diubah.
    const target = Math.min(Math.max(Math.trunc(Number(form.sortOrder)) || position, 1), last)
    if (props.item) {
      if (target === position) await updateItem(props.item.id, body)
      else await moveTo(props.item, body, target)
    } else {
      const created = await createItem(body)
      if (target !== position) await moveTo(created, body, target)
    }
    emit('saved', body.name)
  } catch (e) {
    errors.value = [{ message: errorMessage(e) }]
  } finally {
    saving.value = false
  }
}

/** Pindah ke posisi yang diketik, barang lain bergeser. Tanpa ini dua barang bisa bernomor sama. */
// shortcut: PUT berurutan, gagal di tengah meninggalkan urutan setengah jadi. Ganti saat API punya endpoint urutan.
async function moveTo(item: Item, body: Parameters<typeof updateItem>[1], target: number) {
  const order = props.items.filter((i) => i.id !== item.id)
  order.splice(target - 1, 0, item)
  await updateItem(item.id, { ...body, sortOrder: target })
  for (const [i, other] of order.entries())
    if (other.id !== item.id && other.sortOrder !== i + 1)
      await updateItem(other.id, { ...other, sortOrder: i + 1 })
}
</script>

<template>
  <AppDrawer
    :title="item ? 'Ubah barang' : 'Tambah barang'"
    :saving="saving"
    :errors="errors"
    @close="emit('close')"
    @save="save"
  >
    <AppInput
      id="item-name"
      v-model="form.name"
      label="Nama barang (wajib)"
      maxlength="40"
      autofocus
      :icon="Box"
      :error="nameTouched ? nameHelp : ''"
      @blur="nameTouched = true"
    />
    <AppSelect v-model="form.unitId" label="Satuan (wajib)" :options="options" />
    <button
      v-if="!newUnit.open"
      type="button"
      class="-mt-sm min-h-9 cursor-pointer self-start font-semibold text-primary max-lg:min-h-11"
      @click="newUnit.open = true"
    >
      + Tambah satuan baru
    </button>
    <div v-else class="flex flex-col gap-md rounded-card border border-border p-lg">
      <AppInput v-model="newUnit.name" label="Nama satuan" @keydown.enter.prevent="addUnit" />
      <AppToggle v-model="newUnit.allowDecimal" label="Boleh desimal" description="Mis. 0,5 kg." />
      <AppButton variant="outline" :loading="newUnit.saving" @click="addUnit"
        >Simpan satuan</AppButton
      >
    </div>
    <MoneyInput
      v-model="form.price"
      label="Harga per satuan"
      hint="Harga terakhir. Masih bisa diubah saat membuat nota. Kosongkan bila belum tahu."
    />
    <AppInput
      v-model="form.sortOrder"
      label="Urutan tampil"
      short
      inputmode="numeric"
      hint="Angka kecil tampil lebih dulu di aplikasi HP."
    />
    <AppToggle
      v-model="form.isActive"
      label="Tampilkan di aplikasi HP"
      description="Matikan bila barang sudah tidak dijual. Nota lama tidak berubah."
    />
  </AppDrawer>
</template>
