import { http } from '@/core/api/http'
import type { AuthResponse, ChangePasswordRequest, LoginRequest } from '@/types/auth'

export const login = async (body: LoginRequest) =>
  (await http.post<AuthResponse>('/api/auth/login', body)).data

export const changePassword = async (body: ChangePasswordRequest) =>
  (await http.post<AuthResponse>('/api/auth/change-password', body)).data
