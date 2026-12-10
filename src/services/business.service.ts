import { http } from '@/core/api/http'
import type { Business, SaveBusiness } from '@/types/business'

export const getBusiness = async () => (await http.get<Business>('/api/business')).data
export const updateBusiness = async (body: SaveBusiness) =>
  (await http.put<Business>('/api/business', body)).data
export const getLogo = async () =>
  (await http.get<Blob>('/api/business/logo', { responseType: 'blob' })).data
export const uploadLogo = async (file: File) => {
  await http.put('/api/business/logo', file, { headers: { 'Content-Type': file.type } })
}
export const deleteLogo = async () => {
  await http.delete('/api/business/logo')
}
