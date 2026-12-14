import templates from '@/data/templates.json'
import { createItem, listItems } from '@/services/item.service'
import { createUnit, listUnits } from '@/services/unit.service'

/** Isi barang dari template Warung makan. Nama yang sudah ada dilewati, jadi aman diulang. */
export async function seedWarungMakan() {
  const template = templates.find((t) => t.id === 'warung-makan')!
  const [items, units] = await Promise.all([listItems(), listUnits()])
  const existing = new Set(items.map((i) => i.name.toLowerCase()))
  for (const [index, seed] of template.items.entries()) {
    if (existing.has(seed.name.toLowerCase())) continue
    let unit = units.find((u) => u.name.toLowerCase() === seed.unit)
    if (!unit) {
      unit = await createUnit({ name: seed.unit, allowDecimal: seed.unit === 'kg' })
      units.push(unit)
    }
    await createItem({
      name: seed.name,
      unitId: unit.id,
      categoryId: null,
      price: 0,
      sortOrder: index + 1,
      isActive: true,
    })
  }
}
