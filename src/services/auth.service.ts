import { http } from '@/core/api/http'
import type { AuthResponse, LoginRequest } from '@/types/auth'

export const login = async (body: LoginRequest) =>
  (await http.post<AuthResponse>('/api/auth/login', body)).data
