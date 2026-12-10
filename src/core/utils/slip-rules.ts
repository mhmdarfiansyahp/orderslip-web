/** Aturan bisnis kecil tanpa impor, supaya bisa dicek langsung dengan node. */

/** Keputusan 7 Des 2026: Total Qty hanya baris barang; baris bersatuan "rp" tidak dihitung. */
export const countsAsQty = (line: { lineType: string; unitName: string }) =>
  line.lineType === 'Item' && line.unitName.toLowerCase() !== 'rp'

export const totalQty = (lines: { lineType: string; unitName: string; quantity: number }[]) =>
  Math.round(lines.filter(countsAsQty).reduce((sum, l) => sum + l.quantity, 0) * 100) / 100

/** "0812..." / "812..." / "+62 812..." → "62812...". Kosong tetap kosong. */
export function normalizeWhatsApp(input: string): string {
  const digits = input.replace(/\D/g, '')
  if (digits.startsWith('0')) return `62${digits.slice(1)}`
  if (digits.startsWith('8')) return `62${digits}`
  return digits
}

export const isValidWhatsApp = (n: string) => /^62\d{8,13}$/.test(n)

/** "6281234567890" → "+62 812-3456-7890" */
export function formatWhatsApp(n: string): string {
  const rest = n.slice(2)
  const groups = [rest.slice(0, 3), rest.slice(3, 7), rest.slice(7)].filter(Boolean)
  return `+62 ${groups.join('-')}`
}
