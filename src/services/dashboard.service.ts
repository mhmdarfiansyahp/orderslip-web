import { http } from '@/core/api/http'
import type { DashboardSummary } from '@/types/dashboard'

export const getDashboard = async (year: number, month: number) =>
  (await http.get<DashboardSummary>('/api/dashboard', { params: { year, month } })).data
