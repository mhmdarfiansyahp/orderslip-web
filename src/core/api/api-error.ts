import { isAxiosError } from 'axios'

/** Ubah tiga bentuk error backend ({error}, ProblemDetails, ValidationProblemDetails) jadi satu kalimat. */
export function errorMessage(e: unknown): string {
  if (!isAxiosError(e)) return 'Terjadi kesalahan. Coba lagi.'
  if (!e.response)
    return 'Periksa koneksi internet Anda, lalu coba lagi. Data yang sudah tersimpan tidak hilang.'
  const data = e.response.data as
    { error?: string; detail?: string; errors?: Record<string, string[]> } | undefined
  const validation = data?.errors && Object.values(data.errors).flat()[0]
  if (data?.error) return data.error
  if (validation) return validation
  if (data?.detail) return data.detail
  if (e.response.status === 404) return 'Data tidak ditemukan di server.'
  return `Server membalas kode ${e.response.status}.`
}

export const errorStatus = (e: unknown) => (isAxiosError(e) ? e.response?.status : undefined)
