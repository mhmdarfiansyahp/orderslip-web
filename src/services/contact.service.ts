import { http } from '@/core/api/http'
import type { Contact, SaveContact } from '@/types/contact'

export const listContacts = async () => (await http.get<Contact[]>('/api/contacts')).data
export const getContact = async (id: string) =>
  (await http.get<Contact>(`/api/contacts/${id}`)).data
export const createContact = async (body: SaveContact) =>
  (await http.post<Contact>('/api/contacts', body)).data
export const updateContact = async (id: string, body: SaveContact) =>
  (await http.put<Contact>(`/api/contacts/${id}`, body)).data
export const deleteContact = async (id: string) => {
  await http.delete(`/api/contacts/${id}`)
}
