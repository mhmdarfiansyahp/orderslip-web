import type { User } from '@/types/auth'

const KEY = 'orderslip.session'

export interface Session {
  token: string
  user: User
}

/** Klaim JWT, atau null bila token rusak. Hanya untuk tampilan dan guard; server tetap memverifikasi. */
function claims(token: string): { role?: string; exp?: number } | null {
  try {
    return JSON.parse(atob(token.split('.')[1]!.replace(/-/g, '+').replace(/_/g, '/')))
  } catch {
    return null
  }
}

export function loadSession(): Session | null {
  try {
    const session = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Session | null
    if (!session) return null
    const c = claims(session.token)
    if (!c?.role || (c.exp && c.exp * 1000 < Date.now())) return null
    return { ...session, user: { ...session.user, role: c.role as User['role'] } }
  } catch {
    return null
  }
}

export const saveSession = (session: Session) => localStorage.setItem(KEY, JSON.stringify(session))
export const clearSession = () => localStorage.removeItem(KEY)
