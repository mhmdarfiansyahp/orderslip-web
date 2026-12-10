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
}

export interface AuthResponse {
  token: string
  expiresAt: string
  user: User
}
