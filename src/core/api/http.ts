import axios from 'axios'
import { apiUrl } from '@/core/config'
import { loadSession } from '@/core/auth/token-storage'

export const http = axios.create({ baseURL: apiUrl, timeout: 20_000 })

let unauthorized = () => {}
export const onUnauthorized = (handler: () => void) => (unauthorized = handler)

http.interceptors.request.use((config) => {
  const token = loadSession()?.token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

http.interceptors.response.use(undefined, (error) => {
  // Login gagal juga 401, itu bukan "sesi berakhir".
  if (error.response?.status === 401 && !error.config?.url?.endsWith('/api/auth/login'))
    unauthorized()
  return Promise.reject(error)
})
