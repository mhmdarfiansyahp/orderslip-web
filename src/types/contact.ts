import type { ContactType } from './enums'

export interface Contact {
  id: string
  name: string
  whatsAppNumber: string | null
  address: string | null
  type: ContactType
  isDefault: boolean
}

export type SaveContact = Omit<Contact, 'id'>
