import type { Role } from './enums'

export interface LoginRequest {
  email: string
  password: string
}

export interface User {
  id: string
  name: string
  email: string
  role: Role
  businessId: string | null
  businessName: string | null
  /** True setelah Super admin mereset password: pengguna wajib menggantinya dulu. */
  mustChangePassword?: boolean
}

/** `currentPassword` tidak dikirim saat wajib ganti password (baru masuk dengan password sementara). */
export interface ChangePasswordRequest {
  currentPassword?: string
  newPassword: string
}

export interface AuthResponse {
  token: string
  expiresAt: string
  user: User
}
