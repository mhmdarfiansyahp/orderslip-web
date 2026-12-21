// Bentuk respons /api/admin/*, sama dengan `AdminDtos.cs` di backend.
import type { PaymentStatus, Role, SlipMode } from './enums'
import type { PagedResult } from './paged'

export interface AdminBusiness {
  id: string
  name: string
  businessType: string | null
  ownerName: string
  ownerEmail: string
  createdAt: string
  slipCount: number
  lastActiveAt: string | null
  isActive: boolean
}

export interface AdminBusinessDetail extends AdminBusiness {
  address: string | null
  slipPrefix: string
  lastSlipNumber: number
  footerText: string | null
  ownerId: string
  ownerIsActive: boolean
  monthSlipCount: number
  monthTotal: number
  unpaidTotal: number
  unpaidCount: number
  itemCount: number
  contactCount: number
  prevMonthTotal: number
  ownerLastLoginAt: string | null
  modes: SlipMode[]
  paymentStatuses: PaymentStatus[]
}

export interface AdminUser {
  id: string
  name: string
  email: string
  role: Role
  businessName: string | null
  isActive: boolean
  lastLoginAt: string | null
}

export interface CreateUser {
  role: Role
  businessName: string | null
  name: string
  email: string
  password: string
  mustChangePassword: boolean
}

export interface ResetPasswordResult {
  temporaryPassword: string
}

export interface AdminQuery {
  status?: 'active' | 'inactive'
  q?: string
  page?: number
}

/** `counts` dipakai untuk angka di tab. */
export type AdminList<T> = PagedResult<T> & {
  counts?: { all: number; active: number; inactive: number }
}
