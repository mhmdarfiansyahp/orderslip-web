export interface Item {
  id: string
  name: string
  unitId: string
  unitName: string
  unitAllowDecimal: boolean
  categoryId: string | null
  price: number
  sortOrder: number
  isActive: boolean
}

export type SaveItem = Pick<
  Item,
  'name' | 'unitId' | 'categoryId' | 'price' | 'sortOrder' | 'isActive'
>
