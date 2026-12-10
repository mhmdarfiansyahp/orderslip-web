import { http } from '@/core/api/http'
import type { Item, SaveItem } from '@/types/item'

export const listItems = async () =>
  (await http.get<Item[]>('/api/items', { params: { includeInactive: true } })).data
export const createItem = async (body: SaveItem) => (await http.post<Item>('/api/items', body)).data
export const updateItem = async (id: string, body: SaveItem) =>
  (await http.put<Item>(`/api/items/${id}`, body)).data
export const deleteItem = async (id: string) => {
  await http.delete(`/api/items/${id}`)
}
