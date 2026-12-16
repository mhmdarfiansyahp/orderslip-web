import { http } from '@/core/api/http'
import type { PagedResult } from '@/types/paged'
import type { Slip, SlipQuery, SlipSummary } from '@/types/slip'

export const listSlips = async (params: SlipQuery, signal?: AbortSignal) =>
  (await http.get<PagedResult<SlipSummary>>('/api/slips', { params, signal })).data

// shortcut: ambil semua halaman untuk cari, ekspor, dan tab "Belum dibayar". Ganti saat API
// punya parameter q dan filter "belum lunas" (semua status selain Paid).
export async function listAllSlips(params: SlipQuery, signal?: AbortSignal) {
  const all: SlipSummary[] = []
  for (let page = 1; ; page++) {
    const result = await listSlips({ ...params, page, pageSize: 100 }, signal)
    all.push(...result.items)
    if (page >= result.totalPages) return all
  }
}

export const getSlip = async (id: string) => (await http.get<Slip>(`/api/slips/${id}`)).data
export const markPaid = async (id: string) => {
  await http.post(`/api/slips/${id}/mark-paid`)
}
export const markUnpaid = async (id: string) => {
  await http.post(`/api/slips/${id}/mark-unpaid`)
}
export const deleteSlip = async (id: string) => {
  await http.delete(`/api/slips/${id}`)
}
