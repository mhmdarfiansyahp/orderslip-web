// shortcut: data contoh dari desain. Ganti saat backend punya endpoint template.
import data from '@/data/templates.json'
import type { SlipMode } from '@/types/enums'

export interface Template {
  id: string
  name: string
  mode: SlipMode | null
  active: boolean
  items: { name: string; unit: string }[]
}

export const templates = data as Template[]

export const modeLabel = (mode: SlipMode | null) =>
  mode === 'OrderToSupplier' ? 'Pesan ke pemasok' : mode ? 'Nota ke pelanggan' : 'dipilih pemilik'
