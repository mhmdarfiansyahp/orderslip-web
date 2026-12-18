import { onScopeDispose, ref, shallowRef } from 'vue'
import { errorMessage, errorStatus } from '@/core/api/api-error'
import { alertError } from './useAlert'

/**
 * Muat data. Hasil permintaan lama dibuang saat reload.
 * `showSkeleton` baru true bila memuat > 300 ms.
 */
export function useAsync<T>(load: (signal: AbortSignal) => Promise<T>) {
  const data = shallowRef<T>()
  const error = ref('')
  const loading = ref(false)
  const showSkeleton = ref(false)
  let controller: AbortController | undefined
  let timer: ReturnType<typeof setTimeout> | undefined

  async function reload() {
    controller?.abort()
    const mine = (controller = new AbortController())
    clearTimeout(timer)
    timer = setTimeout(() => (showSkeleton.value = loading.value), 300)
    loading.value = true
    error.value = ''
    try {
      const result = await load(mine.signal)
      if (mine === controller) data.value = result
    } catch (e) {
      if (mine !== controller) return
      error.value = errorMessage(e)
      // 401 sudah ditangani interceptor.
      if (errorStatus(e) !== 401) alertError(error.value, reload, 'Gagal memuat data')
    } finally {
      if (mine === controller) {
        loading.value = false
        showSkeleton.value = false
        clearTimeout(timer)
      }
    }
  }

  onScopeDispose(() => {
    controller?.abort()
    controller = undefined
    clearTimeout(timer)
  })
  reload()
  return { data, error, loading, showSkeleton, reload }
}
