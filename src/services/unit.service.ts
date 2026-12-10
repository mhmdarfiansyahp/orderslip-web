import { http } from '@/core/api/http'
import type { Unit } from '@/types/unit'

export const listUnits = async () => (await http.get<Unit[]>('/api/units')).data
export const createUnit = async (body: Omit<Unit, 'id'>) =>
  (await http.post<Unit>('/api/units', body)).data
