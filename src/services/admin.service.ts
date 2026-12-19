// Endpoint /api/admin/* (BE-10) ada di backend `AdminController`. Hanya akun SuperAdmin yang boleh memanggilnya.
import { http } from '@/core/api/http'
import type {
  AdminBusiness,
  AdminBusinessDetail,
  AdminList,
  AdminQuery,
  AdminUser,
  CreateUser,
  ResetPasswordResult,
} from '@/types/admin'

export const listBusinesses = async (params: AdminQuery) =>
  (await http.get<AdminList<AdminBusiness>>('/api/admin/businesses', { params })).data
export const getAdminBusiness = async (id: string) =>
  (await http.get<AdminBusinessDetail>(`/api/admin/businesses/${id}`)).data
export const listUsers = async (params: AdminQuery) =>
  (await http.get<AdminList<AdminUser>>('/api/admin/users', { params })).data
export const setUserActive = async (id: string, isActive: boolean) => {
  await http.patch(`/api/admin/users/${id}`, { isActive })
}
export const resetUserPassword = async (id: string) =>
  (await http.post<ResetPasswordResult>(`/api/admin/users/${id}/reset-password`)).data
export const createUser = async (body: CreateUser) => {
  await http.post('/api/admin/users', body)
}
