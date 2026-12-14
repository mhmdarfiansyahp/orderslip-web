import type { LineType, PaymentStatus, SlipMode, SlipStatus } from './enums'

export interface SlipSummary {
  id: string
  number: string
  slipDate: string
  contactName: string
  total: number
  totalQty: number
  status: SlipStatus
  paymentStatus: PaymentStatus
  paidAt: string | null
  lineCount: number
  printedAt: string | null
}

export interface SlipLine {
  id: string
  itemId: string | null
  lineType: LineType
  itemName: string
  unitName: string
  quantity: number
  price: number
  amount: number
  note: string | null
  sortOrder: number
}

export interface Slip {
  id: string
  number: string
  mode: SlipMode
  contactId: string | null
  contactName: string
  slipDate: string
  note: string | null
  status: SlipStatus
  paymentStatus: PaymentStatus
  total: number
  totalQty: number
  printedAt: string | null
  paidAt: string | null
  businessName: string
  businessAddress: string | null
  footerText: string | null
  lines: SlipLine[]
}

export interface SlipQuery {
  from?: string
  to?: string
  paymentStatus?: PaymentStatus
  contactId?: string
  page?: number
  pageSize?: number
}
